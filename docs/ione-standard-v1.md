# iONE Compatibility Standard

**Version 1.0 · Draft for review · 2026-08-04**
**G.T. GmbH, Berlin**

---

## 1. Scope

This standard states the requirements a component must meet to be operated as
part of an iONE home energy system.

It applies to heat pumps, hydronic modules, thermal and domestic hot-water
stores, batteries, inverters, charge controllers, emitters with electronic
control, meters, and gateways.

It is a specification, not a procurement document. It names no manufacturer,
excludes no manufacturer, and mandates no proprietary technology. Any company
whose equipment meets these requirements can be part of the platform.

This standard defines **requirements on the component**. It does not define the
iONE cloud, the iONE data model or any iONE product. Those are described
elsewhere and are not required reading to build a conformant device.

### 1.1 What conformance is worth

A conformant component may be listed in the iONE catalogue, specified by the
iONE configurator, installed by the iONE installer network, monitored by the
iONE operating layer, and covered by iONE service contracts.

A non-conformant component can still be connected to an iONE installation. It
will not be monitored, diagnosed, updated or covered.

---

## 2. Conformance language

The key words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT** and **MAY** are
to be interpreted as described in RFC 2119.

A requirement identifier (`C-1`, `T-4`, …) is stable across versions of this
standard. A requirement is never renumbered; it is deprecated and replaced.

---

## 3. Conformance classes

A component declares one class. Higher classes include all requirements of the
lower ones.

| Class | Name | What iONE may do with the component |
|---|---|---|
| **A** | Monitored | Read telemetry and faults. No control. |
| **B** | Controlled | Class A, plus write operating set-points. |
| **C** | Managed | Class B, plus managed firmware and predictive maintenance. |

Class A is the minimum for listing. Class B is required for any component whose
operation the platform schedules — batteries, inverters, heat pumps, hydronic
modules. Class C is required for any component sold with an iONE service
contract.

---

## 4. Communication

**C-1** The component MUST expose a network interface on the local installation
network: Ethernet 100BASE-TX or better, or IEEE 802.11 in the 2.4 GHz band.

**C-2** The component MUST support at least one of the following open
application protocols on that interface: **Modbus TCP**, **MQTT 3.1.1 or 5.0**,
or **SunSpec Modbus**. A proprietary protocol MAY be offered in addition. A
proprietary protocol as the only interface does not conform.

**C-3** The register map, topic structure or model set MUST be published in
machine-readable form (CSV, JSON or a SunSpec model identifier), MUST be
publicly retrievable without a non-disclosure agreement, and MUST be versioned.

**C-4** The component MUST be fully operable — readable and, for Class B and
above, controllable — **without any connection to the manufacturer's cloud**. A
component that requires a vendor cloud to expose its data does not conform.

**C-5** For Class B and above, operating set-points MUST be writable over the
local interface, and the component MUST report the set-point currently in force.

**C-6** The component MUST tolerate loss of the link to the operating layer. On
loss it MUST fall back to a documented safe local mode within a stated time, and
MUST NOT stop heating, cooling or protecting itself because a network is absent.

**C-7** Serial interfaces (Modbus RTU over RS-485, CAN) MAY be provided in
addition and are welcome, but do not by themselves satisfy `C-1`.

**C-8** The component MUST keep time in UTC internally and SHOULD synchronise
via NTP. Local time is a presentation concern and MUST NOT appear in telemetry.

---

## 5. Telemetry

**T-1** The component MUST expose at least the minimum data set for its class:

| Component class | Minimum telemetry |
|---|---|
| Heat pump | Electrical power in, thermal power out, flow and return temperature, outdoor temperature, compressor state and frequency, operating mode, energy counters (electrical in, thermal out) |
| Hydronic module | Circuit temperatures, pump states, valve positions, active circuit |
| Thermal / DHW store | Top and bottom temperature, charge state, active heat source |
| Battery | State of charge, state of health, DC voltage and current, cell temperature range, cycle count, energy counters (charge, discharge) |
| Inverter / charge controller | AC power per phase, DC power per input, grid frequency and voltage, operating mode, energy counters |
| Emitter with control | Room temperature, set-point, valve or fan state |
| Meter | Active power per phase, imported and exported energy counters |

**T-2** Power and state values MUST be readable at intervals of 60 s or shorter.
Temperature values MUST be readable at intervals of 300 s or shorter.

**T-3** Every value MUST carry, or be retrievable with, a UTC timestamp in
ISO 8601 format with an explicit `Z` (`2026-08-04T09:35:12Z`). Fractional
seconds MAY be included. Local offsets MUST NOT be used.

**T-4** Units MUST be SI and MUST be documented per register or topic. Scaling
factors MUST be explicit. A value whose unit can only be inferred does not
conform.

**T-5** Energy counters MUST be monotonic, MUST survive a power cycle, and MUST
document their roll-over behaviour.

**T-6** The component SHOULD buffer at least 24 hours of telemetry locally and
backfill it, with original timestamps, when the link is restored. For Class C
this is a MUST.

**T-7** The component MUST expose its identity: manufacturer, model designation,
serial number, hardware revision and firmware version, all machine-readable.

---

## 6. Diagnostics

**D-1** Faults MUST be exposed as machine-readable codes. A fault indicated only
by a local display, a blinking LED or an audible signal does not conform.

**D-2** The manufacturer MUST publish the complete fault code table, including
for each code: a stable identifier, a plain-language description, a severity, and
the recommended action.

**D-3** Severity MUST be one of: `info`, `warning`, `fault`, `safety`. A `safety`
code MUST NOT be clearable remotely.

**D-4** The component MUST expose the operating data required to detect
degradation before failure. At minimum: operating hours, start counts, and the
class-specific quantities that drift — compressor current and suction/discharge
temperatures for heat pumps, cell voltage spread and internal resistance for
batteries, pump current for hydronic modules.

**D-5** For Class C, the component MUST support a self-test that can be triggered
remotely and returns a machine-readable result.

**D-6** Fault codes MUST remain stable across firmware versions within a major
version. A code MUST NOT be reused for a different condition.

---

## 7. Firmware

**F-1** The component MUST support firmware update over the network interface,
without a site visit and without proprietary tooling beyond a documented
procedure.

**F-2** Firmware images MUST be cryptographically signed by the manufacturer, and
the component MUST verify the signature before installing.

**F-3** The component MUST be able to roll back to the previously installed
version.

**F-4** A firmware update MUST NOT change the meaning of an existing register,
topic or fault code within a major version. Additions are permitted;
redefinitions are not.

**F-5** Firmware versions MUST follow semantic versioning and MUST be readable
over the interface (`T-7`).

**F-6** The manufacturer MUST publish a changelog for every released version.

**F-7** The manufacturer MUST state a support window: the period during which
security fixes will be issued, expressed in years from the last shipment of the
model. iONE's minimum for new listings is stated in the partner agreement, not
here, so that it can be raised without reissuing this standard.

**F-8** For Class C, the component MUST accept firmware campaigns scheduled by
the operating layer, and MUST report the outcome.

---

## 8. Security

**S-1** The component MUST NOT ship with a shared default password. Credentials
MUST be unique per device, or MUST be set during commissioning before the device
becomes operable.

**S-2** All traffic leaving the installation MUST be protected with TLS 1.2 or
later, and the component MUST validate the server certificate.

**S-3** The component MUST NOT contain hardcoded credentials, undocumented
service accounts, or undocumented remote-access channels. This includes
manufacturer support access.

**S-4** Each device MUST have its own identity and credential. A credential
shared across a production batch does not conform.

**S-5** The component SHOULD implement secure boot. For Class C this is a MUST.

**S-6** The manufacturer MUST publish a security contact and a vulnerability
disclosure procedure, and MUST state the time within which a report is
acknowledged.

**S-7** The component MUST log configuration changes and remote commands, with
timestamp and origin, and MUST make that log readable.

**S-8** The component MUST meet the applicable radio-equipment cybersecurity
requirements in the market where it is placed (in the EU: Delegated Regulation
2022/30 under the RED, and the harmonised EN 18031 series where applicable).

---

## 9. Certification and marking

**X-1** The component MUST carry CE marking and the manufacturer MUST make the
EU Declaration of Conformity available.

**X-2** The component MUST hold the product standards applicable to its class,
including at minimum:

| Class | Applicable standards |
|---|---|
| Heat pump | EN 14511 (performance), EN 12102 (sound power), EN 378 or the applicable refrigerant safety standard |
| Battery system | IEC 62619 (safety of secondary cells), IEC 62477-1 (power conversion safety) |
| Grid-connected inverter | EN 50549-1, and the national grid code of the market — in Germany VDE-AR-N 4105 |
| Meter | Directive 2014/32/EU (MID) where the reading is used commercially |
| Store / hydronic module | Pressure Equipment Directive 2014/68/EU where applicable |

**X-3** Declared performance figures MUST be traceable to a test report from an
accredited laboratory. A figure available only as a marketing claim is not
accepted into the iONE catalogue.

**X-4** iONE conformance is established by: manufacturer self-declaration against
this standard, submission of the machine-readable interface documentation
(`C-3`) and fault code table (`D-2`), and an interoperability test against the
iONE reference implementation.

**X-5** A component that passes MAY be identified as **iONE Compatible, Class
&lt;A|B|C&gt;, Standard 1.0**. The marking MUST always carry the class and the
standard version.

---

## 10. Versioning of this standard

**V-1** This standard uses semantic versioning. A minor version adds
requirements that a conforming component can meet without hardware change. A
major version may not.

**V-2** A requirement is never renumbered. It is marked deprecated, with the
version in which it was deprecated and the requirement that replaces it.

**V-3** When a new major version is published, the previous major version remains
valid for listings for a period stated at publication, so that a manufacturer
mid-development is not stranded.

---

## Annex A — Conformance checklist

A manufacturer submitting a component completes this list. Every line is
answered `yes`, `no` or `not applicable, because …`.

**Communication** C-1 · C-2 · C-3 · C-4 · C-5 (B, C) · C-6 · C-8
**Telemetry** T-1 · T-2 · T-3 · T-4 · T-5 · T-6 (C) · T-7
**Diagnostics** D-1 · D-2 · D-3 · D-4 · D-5 (C) · D-6
**Firmware** F-1 · F-2 · F-3 · F-4 · F-5 · F-6 · F-7 · F-8 (C)
**Security** S-1 · S-2 · S-3 · S-4 · S-5 (C) · S-6 · S-7 · S-8
**Certification** X-1 · X-2 · X-3 · X-4

Attachments required: interface documentation (`C-3`), fault code table (`D-2`),
Declaration of Conformity (`X-1`), test reports (`X-3`).

---

## Annex B — Decisions required before publication

This draft deliberately leaves the following to the owner rather than inventing
policy. Each one is a commercial decision, not a technical one.

1. **`F-7` support window.** What minimum does iONE require — years from last
   shipment? Heating equipment lives 15–20 years; a 5-year window would make the
   platform's own service promise impossible to keep.
2. **`C-2` protocol list.** Modbus TCP, MQTT and SunSpec are proposed. Adding
   EEBus or OCPP would widen the addressable supplier base; each addition is a
   reference implementation iONE has to maintain.
3. **`X-4` interoperability test.** Who runs it, where, at whose cost, and how
   long is a pass valid?
4. **`X-5` marking.** Is "iONE Compatible" registered as a trademark? A
   compatibility mark that is not protected cannot be withdrawn from a partner
   who stops conforming.
5. **Class C and liability.** Managed firmware means iONE pushes updates to
   third-party hardware. The allocation of liability for a failed campaign
   belongs in the partner agreement and must exist before the first Class C
   listing.
6. **Existing catalogue.** The components already in the iONE catalogue
   (CGK-030…060 heat pumps, CGH-06HR150 hydronic module, FP-2PLY / FP-2PGD fan
   coils, the 32 kWh battery) have not been assessed against this standard. They
   should be, before it is published — a standard whose own products do not meet
   it is not credible.
