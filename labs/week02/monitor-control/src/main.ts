import "./style.css";

interface Telemetry {
    ledColor: string;
    audioLevel: number;
}

type ConnectionStatus =
    | "disconnected"
    | "connecting"
    | "connected"
    | "error";

interface DeviceShadow {
    status: ConnectionStatus;
    stale: boolean;
    ledColor: string | null;
    audioLevel: number | null;
}

interface HardwareNavigator extends Navigator {
    serial?: {
        requestPort(): Promise<unknown>;
    };

    bluetooth?: {
        requestDevice(options: {
            acceptAllDevices: boolean;
        }): Promise<unknown>;
    };
}

// In-memory mock device transport.
// No physical hardware communication.

class MockTransport {
    private current: Telemetry | null = null;

    async connect(): Promise<Telemetry> {
        if (this.current === null) {
            const response =
                await fetch("./device.json");

            if (!response.ok) {
                throw new Error(
                    "Cannot load mock device"
                );
            }

            const data: unknown =
                await response.json();

            if (!isTelemetry(data)) {
                throw new Error(
                    "Invalid telemetry"
                );
            }

            this.current = { ...data };
        }

        return { ...this.current };
    }

    setColor(color: string): Telemetry {
        if (!this.current) {
            throw new Error("Device unavailable");
        }

        this.current.ledColor = color;

        return { ...this.current };
    }

    setAudioLevel(level: number): Telemetry {
        if (!this.current) {
            throw new Error("Device unavailable");
        }

        this.current.audioLevel = level;

        return { ...this.current };
    }
}

// Runtime data validation.

function isTelemetry(
    value: unknown
): value is Telemetry {
    if (
        typeof value !== "object" ||
        value === null
    ) {
        return false;
    }

    const data =
        value as Record<string, unknown>;

    return (
        typeof data.ledColor === "string" &&
        /^#[0-9a-fA-F]{6}$/.test(
            data.ledColor
        ) &&
        typeof data.audioLevel === "number" &&
        Number.isFinite(data.audioLevel) &&
        data.audioLevel >= 0 &&
        data.audioLevel <= 100
    );
}

const transport = new MockTransport();

const state: DeviceShadow = {
    status: "disconnected",
    stale: true,
    ledColor: null,
    audioLevel: null
};

const app =
    document.querySelector<HTMLDivElement>(
        "#app"
    );

if (!app) {
    throw new Error("App element not found");
}

app.innerHTML = `
    <main class="dashboard">

        <header>
            <h1>ND02 Monitor & Control</h1>
            <p>
                Week 02 — Vite and TypeScript
            </p>
            <small>
                MOCK DEVICE — NO HARDWARE CONTROL
            </small>
        </header>

        <section class="card">
            <h2>Device Connection</h2>

            <p>
                Status:
                <strong id="status">
                    disconnected
                </strong>
            </p>

            <button id="connectButton">
                Connect Mock
            </button>

            <button id="disconnectButton">
                Disconnect Mock
            </button>

            <p id="freshness">
                No device data
            </p>
        </section>

        <section class="card">
            <h2>LED Color Control</h2>

            <div class="led-layout">

                <div>
                    <p>Requested Color</p>

                    <input
                        id="colorPicker"
                        type="color"
                        value="#22c55e"
                        aria-label="Requested LED color"
                    >
                </div>

                <div>
                    <p>Confirmed Mock Color</p>

                    <div id="confirmedLED"
                         class="led">
                    </div>
                </div>

            </div>

            <p id="confirmedColor">
                Unknown
            </p>

            <button id="applyColor">
                Apply LED Color
            </button>
        </section>

        <section class="card">
            <h2>Audio Level</h2>

            <div class="large-value">
                <span id="audioValue">--</span> %
            </div>

            <meter
                id="audioMeter"
                min="0"
                max="100"
                value="0"
            ></meter>

            <input
                id="audioSlider"
                type="range"
                min="0"
                max="100"
                value="0"
                aria-label="Simulated audio level"
            >

            <p>
                Simulated device telemetry
            </p>
        </section>

        <section class="card">
            <h2>Browser Hardware APIs</h2>

            <pre id="capabilities"></pre>

            <button id="serialPicker">
                Test Serial Picker
            </button>

            <button id="blePicker">
                Test BLE Picker
            </button>

            <p id="pickerResult">
                No picker test performed.
            </p>

            <small>
                Selection only. No port opening,
                GATT connection or device commands.
            </small>
        </section>

        <section class="card">
            <h2>Device Shadow</h2>
            <pre id="jsonOutput"></pre>
        </section>

        <section class="card">
            <h2>Event Log</h2>
            <pre id="eventLog"></pre>
        </section>

    </main>
`;

function element<T extends HTMLElement>(
    id: string
): T {
    const node =
        document.getElementById(id);

    if (!node) {
        throw new Error(
            "Missing element: " + id
        );
    }

    return node as T;
}

const connectButton =
    element<HTMLButtonElement>(
        "connectButton"
    );

const disconnectButton =
    element<HTMLButtonElement>(
        "disconnectButton"
    );

const applyColor =
    element<HTMLButtonElement>(
        "applyColor"
    );

const colorPicker =
    element<HTMLInputElement>(
        "colorPicker"
    );

const audioSlider =
    element<HTMLInputElement>(
        "audioSlider"
    );

const nav =
    navigator as HardwareNavigator;

function log(message: string): void {
    const output =
        element<HTMLElement>("eventLog");

    const time =
        new Date().toLocaleTimeString();

    const lines =
        (output.textContent ?? "")
            .split("\n")
            .filter(Boolean);

    lines.unshift(
        `[${time}] ${message}`
    );

    output.textContent =
        lines.slice(0, 30).join("\n");
}

function render(): void {
    const connected =
        state.status === "connected";

    element("status").textContent =
        state.status;

    element("freshness").textContent =
        state.ledColor === null
            ? "No device data"
            : state.stale
                ? "STALE — last known state"
                : "CURRENT — mock device state";

    connectButton.disabled =
        connected ||
        state.status === "connecting";

    disconnectButton.disabled =
        !connected;

    applyColor.disabled =
        !connected;

    audioSlider.disabled =
        !connected;

    const led =
        element("confirmedLED");

    led.style.backgroundColor =
        state.ledColor ?? "#475569";

    led.style.opacity =
        state.stale ? "0.45" : "1";

    element("confirmedColor").textContent =
        state.ledColor ?? "Unknown";

    element("audioValue").textContent =
        state.audioLevel === null
            ? "--"
            : String(state.audioLevel);

    element<HTMLMeterElement>(
        "audioMeter"
    ).value =
        state.audioLevel ?? 0;

    audioSlider.value =
        String(state.audioLevel ?? 0);

    element("jsonOutput").textContent =
        JSON.stringify(
            {
                transport: "mock",
                ...state
            },
            null,
            2
        );
}

function applyTelemetry(
    telemetry: Telemetry
): void {
    if (state.status !== "connected") {
        return;
    }

    state.ledColor =
        telemetry.ledColor;

    state.audioLevel =
        telemetry.audioLevel;

    state.stale = false;

    render();
}

connectButton.addEventListener(
    "click",
    async () => {
        state.status = "connecting";
        render();

        try {
            const telemetry =
                await transport.connect();

            state.status = "connected";

            applyTelemetry(telemetry);

            log("Mock device connected");
            log("Device state refreshed");

        } catch (error) {
            state.status = "error";
            state.stale = true;

            log(String(error));
        }

        render();
    }
);

disconnectButton.addEventListener(
    "click",
    () => {
        state.status = "disconnected";
        state.stale = true;

        log(
            "Disconnected; device shadow stale"
        );

        render();
    }
);

applyColor.addEventListener(
    "click",
    () => {
        if (
            state.status !== "connected"
        ) {
            return;
        }

        const requestedColor =
            colorPicker.value;

        log(
            "TX mock: setLEDColor " +
            requestedColor
        );

        const confirmed =
            transport.setColor(
                requestedColor
            );

        applyTelemetry(confirmed);

        log(
            "RX mock: LED color confirmed"
        );
    }
);

audioSlider.addEventListener(
    "input",
    () => {
        if (
            state.status !== "connected"
        ) {
            return;
        }

        const level =
            Number(audioSlider.value);

        if (
            !Number.isFinite(level) ||
            level < 0 ||
            level > 100
        ) {
            return;
        }

        const telemetry =
            transport.setAudioLevel(level);

        applyTelemetry(telemetry);

        log(
            "RX mock: audioLevel " + level
        );
    }
);

const capabilities = {
    secureContext:
        window.isSecureContext,

    webSerial:
        Boolean(nav.serial),

    webBluetooth:
        Boolean(nav.bluetooth),

    webUSB:
        "usb" in navigator,

    webHID:
        "hid" in navigator
};

element("capabilities").textContent =
    JSON.stringify(
        capabilities,
        null,
        2
    );

const serialPicker =
    element<HTMLButtonElement>(
        "serialPicker"
    );

const blePicker =
    element<HTMLButtonElement>(
        "blePicker"
    );

serialPicker.disabled =
    !capabilities.secureContext ||
    !capabilities.webSerial;

blePicker.disabled =
    !capabilities.secureContext ||
    !capabilities.webBluetooth;

serialPicker.addEventListener(
    "click",
    async () => {
        try {
            if (!nav.serial) {
                throw new Error(
                    "Web Serial unavailable"
                );
            }

            await nav.serial.requestPort();

            element(
                "pickerResult"
            ).textContent =
                "Serial port selected. " +
                "Port not opened.";

            log("Serial permission granted");

        } catch (error) {
            element(
                "pickerResult"
            ).textContent =
                "Serial picker: " +
                String(error);
        }
    }
);

blePicker.addEventListener(
    "click",
    async () => {
        try {
            if (!nav.bluetooth) {
                throw new Error(
                    "Web Bluetooth unavailable"
                );
            }

            await nav.bluetooth.requestDevice({
                acceptAllDevices: true
            });

            element(
                "pickerResult"
            ).textContent =
                "BLE device selected. " +
                "GATT not connected.";

            log("BLE permission granted");

        } catch (error) {
            element(
                "pickerResult"
            ).textContent =
                "BLE picker: " +
                String(error);
        }
    }
);

log("Application initialized");

render();