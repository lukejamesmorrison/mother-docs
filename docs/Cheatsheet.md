# Cheatsheet

This cheatsheet contains commands and hooks for all Mother project scripts. Currently, this includes [Mother Core](Framework/README.md), [Mother OS](IngameScript/IngameScript.md), [Mother GUI](MotherGUI/README.md), and [Mother Autopilot System (MAPS)](MotherAutopilotSystem/README.md).  All commands and modules are anotated with the script they belong to, so you can easily find more information about how to use them in the documentation.

:::tip First Time?
If this is your first time here, check out the [Command Line Interface](./IngameScript/CommandLineInterface.md) page to get an overview of how Mother commands work!
:::

[[toc]]

## Command Basics
### Run a command in the terminal
```bash title="Terminal"
# Turn on the Lights group to the color red.
light/color Lights red;
```
Learn more about [running commands](./IngameScript/CommandLineInterface.md#anatomy-of-a-command).


### Define a custom command
```ms title="Programmable Block > Custom Data"
; This section contains all custom defined commands for the grid.
[commands]
; simple command targeting the Cargo Sorter block
WhitelistOre=sorter/add "Cargo Sorter" Ore --mode=whitelist;
; chain commands together into a routine (don't forget the 
; pipe character when using line breaks, and semi-colons at 
; the end of your commands)
RunSorterModeA=
| sorter/add "Cargo Sorter" Ore --mode=whitelist;
| light/color Lights red;
```
Learn more about [custom commands](./IngameScript/CommandLineInterface.md#custom-commands-and-routines).


### Use variables to improve reuse
```ms title="Programmable Block > Custom Data"
; This section contains all custom defined commands for the grid.
[variables]
LIGHT_GROUP=Lights
CARGO_SORTER="Cargo Sorter"

[commands]
; prefix variables with the dollar sign $ character
WhitelistOre=sorter/add $CARGO_SORTER Ore --mode=whitelist;
; use many variables to speed up writing commands
RunSorterModeA=
| sorter/add $CARGO_SORTER Ore --mode=whitelist;
| light/color "$LIGHT_GROUP" red;
```
Learn more about [variables](./IngameScript/CommandLineInterface.md#variables).

### Send commands to other grids remotely
Remote commands are really straight forward! Let's change some lights - we are Marco:
```ms title="Marco > Polo"
; Set the remote grid's lights to red (common Mother command)
@Polo light/color Lights red;

; Run a command defined on this grid (Marco has command defined)
@Polo ShutdownLights;

; Run a command defined on the remote grid using the underscore 
; _ prefix (Polo has the command defined)
@Polo _OpenDoors;
```

```ms title="Marco > Custom Data"
[commands]
ShutdownLights=block/off Lights;
```

```ms title="Polo > Custom Data"
[commands]
OpenDoors=door/open "Hangar Doors";
```
Learn more about [sending commands to other grids](./IngameScript/Modules/Core/IntergridMessageService.md#sending-a-remote-command).

## Conditions
[![Static Badge](https://img.shields.io/badge/Condition_Module-Mother_Core-red?color=red)](Framework/Developer/CoreModules/Conditions.md)

Make decisions with conditions. A condition is a target and a predicate (`"Batteries" low`), or a target, property, operator and value (`grid altitude < 100`). Learn more about [conditional logic](./IngameScript/ConditionalLogic.md).

::: tabs

@tab When rule

Run a routine when a condition changes. The steps after `else;` run when it goes back to false.

```ms title="Programmable Block > Custom Data"
[rules]
LowPower=
| when Batteries low;
|   screen/print "Cockpit:1" "Power is low";
| else;
|   screen/print "Cockpit:1" "Power OK";
```

| Option | Description |
|-|-|
| `--at=<value>` | Change the threshold of a predicate, ie. `low --at=25%`. Also works on `if`. |
| `--buffer=<value>` | Keep a value hovering at the limit from flickering. |
| `--for=<seconds>` | The condition must stay true this long before the rule fires. |
| `--cooldown=<seconds>` | Wait this long between firings. |
| `--every=<seconds>` | Check this rule on its own interval. |

@tab If step

Branch inside any routine, including commands, menu entries and hooks.

```ms title="Programmable Block > Custom Data"
[commands]
Dock=
| if "Main Connector" connectable;
|   connector/lock "Main Connector";
| elseif "Main Connector" connected;
|   screen/print "Cockpit:1" "Already docked";
| else;
|   screen/print "Cockpit:1" "Nothing to dock with";
| end;
```

Compare two values as text with `==` or `!=`, ie. `if $MODE == parked;`.

@tab Predicates

| Block | Predicates |
|-|-|
| Any functional block | `on`, `off` |
| Any block | `working`, `broken` |
| Connector | `connected`, `connectable`, `disconnected` |
| Battery, jump drive | `low`, `critical`, `empty`, `full`, `ready` |
| Gas tank | `low`, `critical`, `empty`, `full`, `stockpiling` |
| Air vent | `low` |
| Door | `open`, `opening`, `closed`, `closing` |
| Landing gear | `ready`, `locked`, `unlocked` |
| Piston | `extending`, `extended`, `retracting`, `retracted`, `stopped` |
| Rotor, hinge | `locked`, `unlocked` |
| Rotor, hinge, piston | `attached`, `detached` |
| Sensor | `detected`, `clear` |
| Cockpit | `occupied`, `empty` |
| Thruster | `weak` |
| `grid` ([MAPS](MotherAutopilotSystem/Modules/FlightControlModule.md#conditions)) | `moving`, `stopped`, `inspace`, `ingravity` |

Properties such as `charge`, `fill`, `angle` and `altitude` are listed on the [Conditional Logic](./IngameScript/ConditionalLogic.md#predicates) page.

:::






## Terminal Blocks (All Blocks)
[![Static Badge](https://img.shields.io/badge/Terminal_Block_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/TerminalBlockModule.md)

:::tip Tip
These commands and hooks work on all blocks accessible by Mother.
:::

::: tabs

@tab Commands

### block/on
Turn the block on.

```
block/on <Block|Group> [--options]
```

### block/off
Turn the block off.
```
block/off <Block|Group> [--options]
```

### block/toggle
Toggle the block on or off.
```
block/toggle <Block|Group> [--options]
```

### block/action
Run a toolbar action on the block. This is more expensive than a traditional command and Malware advises against it. Use this command sparingly to access automations that Mother does not access natively.

```
block/action <Block|Group> <Action> <...ActionArgs>
```

**Example**

We want to run the Set and Move action on a piston.  It accepts two arguments: the `distance` to move and the `speed` of the piston. These values are entered in the same order you would normally enter them via the ingame menus.

```ms title="Terminal"
; set the piston to move to 5m distance at 2.5m/s
block/action DrillPiston SetAndMove 5.0 2.5;
```

  :::tip
  You can view a complete list of block actions [here](https://github.com/malware-dev/MDK-SE/wiki/List-Of-Terminal-Properties-and-Actions).
  :::

### block/actions

Print all available terminal actions for a block. Use this to discover actions for the `block/action` command.

```
block/actions <Block>
```

### block/config
Set a value in the block's custom data.

```
block/config <Block|Group> <Section.Key> <Value>
```

**Example**

Let's update the default scale of our `MapLCD`:

```ms title="Terminal"
; set the scale to 200m
block/config MapLCD general.mapScale 200
```

### block/rename

Rename a block by setting its custom name.

```
block/rename <Block|Group> <NewName>
```

**Example**

```ms title="Terminal"
block/rename "Piston 1" DrillPiston;
```

### tag/get
Get a all blocks with a specific tag. This will print a list of blocks to the terminal window.

```
tag/get <Tag>
```

**Example**

Let's get all blocks with the `#cockpit-displays` tag:

```ms title="Terminal"
tag/get #cockpit-displays;
```

### tag/set

Set a tag on a block or group of blocks.

```
tag/set <Block|Group> <Tag>
```

**Example**

Let's tag our cockpit displays so that we can easily set them to night mode:
    
```ms title="Terminal"
tag/set CockpitDisplays #cockpit-displays;
```

@tab Hooks

|Key        | Trigger                           |
|-          |-                                  |
| `onOn`    | Activated by `block/on` command   |
| `onOff`   | Activated by `block/off` command   |

**Example**

```ms title = "DrillPiston > Custom Data"
[hooks]
onOn=light/color DrillIndicatorLight green;
onOff=light/color DrillIndicatorLight red;
```
or

```ms title="Programmable Block > Custom Data"
[hooks]
DrillPiston.onOn=light/color DrillIndicatorLight green;
"Emergency Batteries".onOff=light/blink "Battery Indicators" off;
```

@tab Properties

Available on every block. Compare with an operator and a value, ie. `working == 0`. Learn more about [block properties](IngameScript/Modules/Extension/TerminalBlockModule.md#properties).

| Property | Description |
|-|-|
| `enabled` | `1` when the block is on, `0` when off. Available on every functional block. |
| `working` | `1` when the block is working, `0` when broken. Available on every block. |

```ms title="Programmable Block > Custom Data"
[commands]
CheckReactor=
| if MainReactor working == 0;
|   light/color "Warning Light" red;
| else;
|   light/color "Warning Light" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `on` | The block is on. |
| `off` | The block is off. |
| `working` | The block is working. |
| `broken` | The block is broken. |

```ms title="Programmable Block > Custom Data"
[rules]
ReactorFault=
| when MainReactor broken;
|   light/color "Warning Light" red;
```

:::

## Air Vents
[![Static Badge](https://img.shields.io/badge/Air_Vent_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/AirVentModule.md)

::: tabs

@tab Commands

### vent/pressurize

Set the air vent to pressurize mode.
```
vent/pressurize <AirVent|Group>
```

### vent/depressurize

Set the air vent to depressurize mode.
```
vent/depressurize <AirVent|Group>
```

### vent/toggle

Toggle the air vent between pressurize and depressurize mode.
```
vent/toggle <AirVent|Group>
```

@tab Hooks

|Key                | Trigger                               |
|-                  |-                                      |
| `onDepressurized`      | Activated when an air vent is in the *Depressurized* state.    |
| `onDepressurizing`       | Activated when an air vent is in the *Depressurizing* state.       |
| `onPressurized`       | Activated when an air vent is in the *Pressurized* state.       |
| `onPressurizing`       | Activated when an air vent is in the *Pressurizing* state.       |

**Example**

```ms title="AirlockVent > Custom Data"
[hooks]
onPressurized=light/color "Airlock Light" green; door/open "Inner Door";
onDepressurized=light/color "Airlock Light" red; door/open "Outer Door";
```

@tab Properties

Compare with an operator and a value, ie. `oxygen < 50%`. Learn more about [air vent properties](IngameScript/Modules/Extension/AirVentModule.md#properties).

| Property | Description |
|-|-|
| `oxygen` | The oxygen level of the room as a ratio, from `0` to `1`. Compare with a percentage, ie. `oxygen < 50%`. |
| `status` | `pressurized`, `pressurizing`, `depressurized` or `depressurizing`. |

```ms title="Programmable Block > Custom Data"
[commands]
EnterAirlock=
| if "Airlock Vent" oxygen > 90%;
|   door/open "Airlock Inner Door";
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `pressurized` | The air vent is pressurized. |
| `pressurizing` | The air vent is pressurizing. |
| `depressurized` | The air vent is depressurized. |
| `depressurizing` | The air vent is depressurizing. |
| `low` | Oxygen is under 50%. |

```ms title="Airlock Vent > Custom Data"
[rules]
Warning=
| when this low;
|   light/color "Airlock Light" red;
| else;
|   light/color "Airlock Light" green;
```

:::

## Batteries
[![Static Badge](https://img.shields.io/badge/Battery_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/BatteryModule.md)

::: tabs

@tab Commands

### battery/charge
Set the battery to `Recharge` mode. Use `--backup` to leave one battery in `Auto` mode while the rest recharge. `--backup` keeps the first matched battery in `Auto`, and `--backup=<Battery>` targets a specific battery.
```
battery/charge <Battery|Group> [--backup[=Battery]] [--options]
```

**Example**
```ms title="Terminal"
battery/charge Batteries --backup=BackupBattery;
```

### battery/discharge
Set the battery to `Discharge` mode.
```
battery/discharge <Battery|Group> [--options]
```

### battery/auto
Set the battery to `Auto` mode.
```
battery/auto <Battery|Group> [--options]
```

### battery/toggle
Toggle the battery between `Auto`, `Recharge` and `Discharge` mode.
```
battery/toggle <Battery|Group> [--options]
```

@tab Properties

Compare with an operator and a value, ie. `charge < 25%`. A group of batteries is compared by its average charge. Learn more about [battery properties](IngameScript/Modules/Extension/BatteryModule.md#properties).

| Property | Description |
|-|-|
| `charge` | The stored charge as a ratio, from `0` to `1`. Compare with a percentage, ie. `charge < 25%`. |
| `mode` | `auto`, `recharge` or `discharge`. |

```ms title="Programmable Block > Custom Data"
[commands]
ManagePower=
| if Batteries charge < 25%;
|   battery/charge Batteries;
| else;
|   battery/auto Batteries;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `auto` | The battery is in auto mode. |
| `recharge` | The battery is in recharge mode. |
| `discharge` | The battery is in discharge mode. |
| `low` | Charge is under 20%. Has a 5% buffer. |
| `critical` | Charge is under 10%. Has a 3% buffer. |
| `empty` | Charge is under 2%. |
| `full` | Charge is over 98%. |
| `ready` | Charge is over 99%. |

```ms title="Programmable Block > Custom Data"
[commands]
PowerCheck=
| if Batteries critical;
|   light/color "Power Light" red;
| elseif Batteries low;
|   light/color "Power Light" yellow;
| else;
|   light/color "Power Light" green;
| end;
```

:::

## Broadcast Controllers
[![Static Badge](https://img.shields.io/badge/Broadcast_Controller_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/BroadcastControllerModule.md)

::: tabs

@tab Commands

### broadcast/send
Send a chat message through a Broadcast Controller. By default, this uses *Message 8*.

```
broadcast/send <Block|Group|Tag> <Message> [--channel=<Channel>] [--sender=<Sender>] [--target=owner|faction|everyone] [--antenna=true|false]
```

**Example**

Name your Broadcast Controller `Bridge Broadcast`, then announce docking to your faction through the antenna:

```ms title="Terminal"
broadcast/send "Bridge Broadcast" "Docking procedure started" --sender=Mothership --target=faction --antenna=true;
```

### broadcast/gps
Send the controller's current world position as a GPS coordinate. The label defaults to Mother's name.

```
broadcast/gps <Block|Group|Tag> [--name=<Label>] [--channel=<Channel>] [--sender=<Sender>] [--target=owner|faction|everyone] [--antenna=true|false]
```

**Example**

Share your ship's location with your faction, using `Mother Ship` as the GPS label:

```ms title="Terminal"
broadcast/gps "Bridge Broadcast" --name="Mother Ship" --target=faction --antenna=true;
```

The default channel is `7` (the controller's *Message 8* slot). A group or tag uses only the first matching controller. The controller stays busy for at least one second, during which any temporary overrides are restored. See the [Broadcast Controller Module](IngameScript/Modules/Extension/BroadcastControllerModule.md) for details.

:::

## Core

:::: tabs

@tab Commands

### boot
Run the Mother OS boot sequence. This is automatically run when the Programmable Block is started, but can be run manually to reset the system.

```ms title="Terminal"
boot
```

### help
Print all commands in the Programmable Block terminal.

```ms title="Terminal"
help
```

### clear
Clear the Programmable Block terminal window.

```ms title="Terminal"
clear
```

### print

Print a text argument to the programmable block terminal.

```ms title="Terminal"
print "Systems ready";
```

### var/set

Set a runtime variable for subsequent steps. Add `--save` to persist its value to
the programmable block's `[variables]` section.

```ms title="Terminal"
var/set MODE parked;
var/set CRUISE_SPEED 85 --save;
```

### ping
[![Static Badge](https://img.shields.io/badge/Almanac-Mother_Core-red?color=red)](IngameScript/Modules/Core/Almanac.md)

Ping all grids on the network and update the Almanac.
```ms title="Terminal"
ping
```

### rename

Rename the grid by setting its custom name. This is useful for giving unique names to printed grids like missiles or drones.


**Options**
| Option   | Values          | Description                                                         |
| -------- | --------------- | ------------------------------------------------------------------- |
| `unique` | **false**, true | Appends a random 5-digit number to the name for uniqueness.         |

**Example**

```ms title="Terminal"
; Set the grid name to "Scout Drone"
rename "Scout Drone";

; Set a unique grid name like "Missile-12345"
rename Missile --unique;
```
::: tip Randomizing Printed Grids
Use the `rename` command with `--unique` in the `onBoot` hook to automatically give unique names to missiles or drones when they are printed and initialized.
:::

### halt
[![Static Badge](https://img.shields.io/badge/Clock-Mother_Core-red?color=red)](Framework/Developer/CoreModules/Clock.md)

Halt all queued tasks and running routines on this script. Pending `wait` delays and parallel commands that have not run yet are cleared.

```ms title="Terminal"
halt
```

### wait
[Command Line Interface](IngameScript/CommandLineInterface.md)

Delay a command or routine for execution. This can be used remotely as well.

```
wait <seconds>
```

**Example**

```ms title="Terminal"
; Light turns red, then after 5 seconds, thew light turns green
light/color IndicatorLight red; wait 5; light/color IndicatorLight green;
```

### purge
[![Static Badge](https://img.shields.io/badge/Almanac-Mother_Core-red?color=red)](IngameScript/Modules/Core/Almanac.md)&nbsp;
[![Static Badge](https://img.shields.io/badge/Local_Storage-Mother_Core-red?color=red)](IngameScript/Modules/Core/LocalStorage.md)


<!-- [Almanac](IngameScript/Modules/Core/Almanac.md), [LocalStorage](IngameScript/Modules/Core/LocalStorage.md) -->

Purge modules of data.  This can be used to reset module data like the Almanac and LocalStorage.

```
purge <modules,> [--options]
```

**Available Modules:**
|Module     | Description                   |
|-          |-                              |
|`*`        | Purge all purgable modules.   |
| `almanac` | Purge the Almanac.            |
| `storage` | Purge LocalStorage.           |

> Use `*`, or list one or more modules separated by commas `,`.

**Options**
<!-- table of cli options -->
| Option  | Values     | Description                                                         |
| ------- | ---------- | ------------------------------------------------------------------- |
| `force` | **false**, true | Acts as safeguard for purging operation. Must be included.     |

To purge all modules, you can use the following command:

```ms title="Terminal"
purge * --force
```

To purge specific modules, you can use the following command:

```ms title="Terminal"
purge almanac,storage --force
```


### dock
[![Static Badge](https://img.shields.io/badge/Docking_Module-Mother_Autopilot_System-red?color=red)](MotherAutopilotSystem/Modules/DockingModule.md)

Dock with a grid and specify optional connectors.  If you do not provide a connector, the grids will automatically select the connectors to use. This is most useful when you are building drones, and utility vehicles with only one connector. 

```
dock <Grid Name> [--options]
```

Options
| Option  | Values  | Unit | Description                        |
| ------- | ------- | ---- | ---------------------------------- |
| `local` | string |   | The name of the connector you wish to use on the local grid. |
| `remote` | string |   | The name of the connector you wish to use on the remote grid. |

**Example**

We want to dock with a grid named `Mothership` using the local grid's connector named `MainConnector`, and the remote grid's connector named `Connector - MS.P1`.

```ms title="Terminal"
; Specify both connectors by name
dock Mothership --local=MainConnector --remote="Connector - MS.P1";

; If there is one connector on our grid, we only specify the remote connector
dock Mothership --remote="Connector - MS.P1";

; Or we let the grids decide which connectors to use
dock Mothership;
```

::::

## Cockpits
[![Static Badge](https://img.shields.io/badge/Copckpit_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/CockpitModule.md)

::: tabs

@tab Commands

### dampeners/on
Turn on thrust dampeners. By default, this command will use your Main cockpit. Otherwise, you may use an optional argument to specify a cockpit.

```
dampeners/on <Cockpit|Group>
```

**Example**

```ms title="Terminal"
; turn on the dampeners of the Main cockpit
dampeners/on

; turn on dampeners for a specific cockpit
dampeners/on RearCockpit
```

### dampeners/off
Turn off thrust dampeners. By default, this command will use your Main cockpit. Otherwise, you may use an optional argument to specify a cockpit.

```
dampeners/off <Cockpit|Group>
```

**Example**

```ms title="Terminal"
; turn off the dampeners of the Main cockpit
dampeners/off

; turn off dampeners for a specific cockpit
dampeners/off RearCockpit
```

### handbrake/on

Turn on the handbrake. By default, this command will use your Main cockpit. Otherwise, you may use an optional argument to specify a cockpit.

```
handbrake/on <Cockpit|Group>
```
**Example**

```ms title="Terminal"
; turn on the handbrake of the Main cockpit
handbrake/on
; turn on handbrake for a specific cockpit
handbrake/on RearCockpit
```

### handbrake/off

Turn off the handbrake. By default, this command will use your Main cockpit. Otherwise, you may use an optional argument to specify a cockpit.

```
handbrake/off <Cockpit|Group>
```

**Example**

```ms title="Terminal"
; turn off the handbrake of the Main cockpit
handbrake/off
; turn off handbrake for a specific cockpit
handbrake/off RearCockpit
```

@tab Hooks

|Key                | Trigger                               |
|-                  |-                                      |
| `onOccupied`          | Run when a Cockpit is occupied by a player.         |
| `onEmpty`        | Run when a Cockpit is empty of players.        |

**Example**

```ms title="MainCockpit > Custom Data"
[hooks]
onOccupied=light/color "Cockpit Indicator" green;
onEmpty=light/color "Cockpit Indicator" red;
```

@tab Properties

Work on cockpits and any other ship controller. Compare with an operator and a value, ie. `dampeners == 0`. Learn more about [cockpit properties](IngameScript/Modules/Extension/CockpitModule.md#properties).

| Property | Description |
|-|-|
| `occupied` | `1` when a player is in control, `0` when not. |
| `dampeners` | `1` when inertial dampeners are on, `0` when off. |
| `handbrake` | `1` when the handbrake is on, `0` when off. |

```ms title="Programmable Block > Custom Data"
[commands]
CheckDampeners=
| if MainCockpit dampeners == 0;
|   light/color "Cockpit Indicator" red;
| else;
|   light/color "Cockpit Indicator" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `occupied` | A player is in control. |
| `empty` | No player is in control. |

`dampeners` and `handbrake` have no predicate. Compare them to `1` (on) or `0` (off).

```ms title="Programmable Block > Custom Data"
[rules]
Occupancy=
| when MainCockpit occupied;
|   light/color "Cockpit Indicator" green;
| else;
|   light/color "Cockpit Indicator" red;
```

:::

## Connectors
[![Static Badge](https://img.shields.io/badge/Connector_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/ConnectorModule.md)

::: tabs

@tab Commands

### connector/lock
Lock a connector or group of connectors.
```
connector/lock <Connector|Group>
```

**Example**

```ms title="Terminal"
connector/lock DockingConnector
```

### connector/unlock
Unlock a connector or group of connectors.
```
connector/unlock <Connector|Group>
```

**Example**

```ms title="Terminal"
connector/unlock DockingConnector
```

### connector/toggle
Toggle the lock state of a connector or group of connectors.
```
connector/toggle <Connector|Group>
```

**Example**

```ms title="Terminal"
connector/toggle DockingConnector
```

@tab Hooks

|Key                | Trigger                                       |
|-                  |-                                              |
| `onLock`          | Run when a connector locks.         |
| `onUnlock`        | Run when a connector unlocks.        |
| `onReady`         | Run when a connector is ready to lock.     |

**Example**

```ms title="DockConnector > Custom Data"
[hooks]
onLock=light/color "Dock Light" red;
onUnlock=light/color "Dock Light" green;
```
or

```ms title="Programmable Block > Custom Data"
[hooks]
DockConnector.onUnlock=light/color "Dock Light" green;
"Fuel Connector".onLock=tank/stockpile FuelTanks;
```

@tab Properties

Compare with an operator and a value, ie. `status == connectable`. Connector conditions are provided by Mother Core, so they also work in [Mother GUI](MotherGUI/README.md). Learn more about [connector properties](IngameScript/Modules/Extension/ConnectorModule.md#properties).

| Property | Description |
|-|-|
| `status` | `unconnected`, `connectable` or `connected`. |

```ms title="Programmable Block > Custom Data"
[commands]
Dock=
| if DockingConnector status == connectable;
|   connector/lock DockingConnector;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `connected` | The connector is locked to another connector. |
| `connectable` | The connector is in range and ready to lock. |
| `unconnected` | The connector is not locked and not in range. |
| `disconnected` | The connector is not locked (`status == unconnected`). |

```ms title="Programmable Block > Custom Data"
[commands]
Dock=
| if "Main Connector" connectable;
|   connector/lock "Main Connector";
| elseif "Main Connector" connected;
|   light/color "Dock Light" green;
| end;

[rules]
Undocked=
| when "Main Connector" disconnected;
|   light/color "Dock Light" red;
```

:::

## Displays
[![Static Badge](https://img.shields.io/badge/Display_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/DisplayModule.md)&nbsp;
[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md)

Use `Block Name:SurfaceIndex` to target a specific surface on cockpits, programmable blocks and sound blocks. The `view/*` and `screen/content|script|scripts` commands are provided by [Mother GUI](MotherGUI/README.md); `screen/bgcolor|color|print` are provided by Mother OS.

::: tabs

@tab Commands

### screen/app

[![Static Badge](https://img.shields.io/badge/Display_Extension_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#screen-app)

Switch a display surface into script mode and select a script, such as `TSS_ArtificialHorizon`. See [Mother GUI Commands](MotherGUI/Commands.md#screen-app) for the list of built-in scripts.

```
screen/app <Display> <ScriptName>
```

```ms title="Terminal"
screen/app "Bridge LCD" "TSS_ArtificialHorizon";
```

### screen/bgcolor

[![Static Badge](https://img.shields.io/badge/Display_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/DisplayModule.md)

Set the background color of the screen using RGB values.

```
screen/bgcolor <Screen|Group> <Color>
```

You have access to the following colors which may be used in place of their RGB or Hex values:

|Name                                                   | RGB         | Hexidecimal   |
|---                                                    |---          | ---           |
|![red](https://img.shields.io/badge/red-FF0000)        |255,0,0      | #FF0000        |
|![green](https://img.shields.io/badge/green-00FF00)    |0,255,0      | #00FF00        |
|![blue](https://img.shields.io/badge/blue-0000FF)      |0,0,255      | #0000FF        |
|![yellow](https://img.shields.io/badge/yellow-FFFF00)  |255,255,0    | #FFFF00        |
|![orange](https://img.shields.io/badge/orange-FFA500)  |255,165,0    | #FFA500        |
|![cyan](https://img.shields.io/badge/cyan-00FFFF)      |0,255,255    | #00FFFF        |
|![magenta](https://img.shields.io/badge/magenta-FF00FF)|255,0,255    | #FF00FF        |
|![white](https://img.shields.io/badge/white-FFFFFF)    |255,255,255  | #FFFFFF        |
|![black](https://img.shields.io/badge/black-000000)    |0,0,0        | #000000        |

**Example**

Imagine we want to change to background color of our airlock screen.

```ms title="Terminal"
; Normal LCD
screen/bgcolor "AirlockStatusScreen" red;

; Cockpit LCD
screen/bgcolor "PilotCockpit:1" red;
```

### screen/color

[![Static Badge](https://img.shields.io/badge/Display_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/DisplayModule.md)

Set the color of the text on the screen using RGB values.

```
screen/color <Screen|Group> <Color>
```

You have access to the following colors which may be used in place of their RGB or Hex values:

|Name                                                   | RGB         | Hexidecimal   |
|---                                                    |---          | ---           |
|![red](https://img.shields.io/badge/red-FF0000)        |255,0,0      | #FF0000        |
|![green](https://img.shields.io/badge/green-00FF00)    |0,255,0      | #00FF00        |
|![blue](https://img.shields.io/badge/blue-0000FF)      |0,0,255      | #0000FF        |
|![yellow](https://img.shields.io/badge/yellow-FFFF00)  |255,255,0    | #FFFF00        |
|![orange](https://img.shields.io/badge/orange-FFA500)  |255,165,0    | #FFA500        |
|![cyan](https://img.shields.io/badge/cyan-00FFFF)      |0,255,255    | #00FFFF        |
|![magenta](https://img.shields.io/badge/magenta-FF00FF)|255,0,255    | #FF00FF        |
|![white](https://img.shields.io/badge/white-FFFFFF)    |255,255,255  | #FFFFFF        |
|![black](https://img.shields.io/badge/black-000000)    |0,0,0        | #000000        |

**Example**

Imagine we want to change to color of our airlock screen.

```ms title="Terminal"
; Normal LCD
screen/color "AirlockStatusScreen" green;

; Cockpit LCD
screen/color "PilotCockpit:1" green;
```

### screen/content

[![Static Badge](https://img.shields.io/badge/Display_Extension_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#screen-content)

Change the content type of a display surface.

```
screen/content <Display> <none|script|text>
```

```ms title="Terminal"
screen/content "Bridge LCD" text;
```

### screen/print

[![Static Badge](https://img.shields.io/badge/Display_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/DisplayModule.md)

Print a message to an LCD panel or group of panels.

```
screen/print <Screen|Group> <Message> <Options>
```

Options
| Option  | Values      | Unit  | Description                                                           |
| ------- | ----------  | ----  | -------------------------------------------------------------------   |
| `color` | RGB, Hex, Name |       | Set the color of the text.                                            |
| `bgcolor` | RGB, Hex, Name |     | Set the background color of the screen.                                |
| `size`  | Number    |       | Set the text size. Must be greater than `0`.                           |
| `alignment` | `left`, `center`, `right` | | Set text alignment on the screen. You can also use the `align` alias.                           |
| `padding` | Number  |       | Set screen text padding.                                               |

You have access to the following colors which may be used in place of their RGB or Hex values:

|Name                                                   | RGB         | Hexidecimal   |
|---                                                    |---          | ---           |
|![red](https://img.shields.io/badge/red-FF0000)        |255,0,0      | #FF0000        |
|![green](https://img.shields.io/badge/green-00FF00)    |0,255,0      | #00FF00        |
|![blue](https://img.shields.io/badge/blue-0000FF)      |0,0,255      | #0000FF        |
|![yellow](https://img.shields.io/badge/yellow-FFFF00)  |255,255,0    | #FFFF00        |
|![orange](https://img.shields.io/badge/orange-FFA500)  |255,165,0    | #FFA500        |
|![cyan](https://img.shields.io/badge/cyan-00FFFF)      |0,255,255    | #00FFFF        |
|![magenta](https://img.shields.io/badge/magenta-FF00FF)|255,0,255    | #FF00FF        |
|![white](https://img.shields.io/badge/white-FFFFFF)    |255,255,255  | #FFFFFF        |
|![black](https://img.shields.io/badge/black-000000)    |0,0,0        | #000000        |

**Example**

Imagine we want to print text to a screen based on our airlock status. We can also control background color, alignment, and padding.

```ms title="Terminal"
; with color name
screen/print "AirlockStatusScreens" "Airlock SAFE" --color=green --size=4.4;

; with RGB value
screen/print "AirlockStatusScreens" "Airlock SAFE" --color=0,255,0 --size=4.4;

; with background color, alignment and padding
screen/print "AirlockStatusScreens" "Airlock SAFE" --color=white --bgcolor=0,60,0 --alignment=center --padding=2.5;

; using align alias
screen/print "AirlockStatusScreens" "Docking Ready" --alignment=right;

; Cockpit LCD
screen/print "PilotCockpit:1" "ALERT" --color=red --size=10;
```

### screen/scripts

[![Static Badge](https://img.shields.io/badge/Display_Extension_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#screen-scripts)

Switch a display to text mode and print the names of the available in-game scripts onto it.

```
screen/scripts <Display>
```

```ms title="Terminal"
screen/scripts "Bridge LCD";
```

### view/back

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-back)

Go back one step in the navigation history, including back from a view owned by another script such as `MapView`.

```
view/back <Display>
```

```ms title="Terminal"
view/back "Bridge LCD";
```

### view/down

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-down)

Move the cursor down on a display.

```
view/down <Display>
```

```ms title="Terminal"
view/down "Bridge LCD";
```

### view/go

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-go)

Open a named view, switch to a named menu, jump to a menu path, or open a view owned by another script on the construct.

```
view/go <Display> <View|Menu|MenuPath> [Block] [--title=<Title>]
```

Options
| Option  | Description                                                                                  |
| ------- | -------------------------------------------------------------------------------------------- |
| `title` | Replace the menu name shown in the header. Applies when opening a menu path. Quote titles with spaces. |

Use `self` instead of a display name inside a Mother GUI menu item to target the current display.

**Example**

```ms title="Terminal"
view/go "Bridge LCD" "RotorView" "Port Rotor";
view/go "Bridge LCD" "EngineeringMenu";
view/go "Bridge LCD" "BridgeMenu > Ship Systems > Mechanical";
view/go "Bridge LCD" "MapView";
view/go "Cockpit:1" MapMenu --title="Map Menu Title";
```

```ms title="Mother GUI > Custom Data"
[menu:MainMenu]
Door=view/go self "DoorView" "Hangar Door"
```

### view/notify

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-notify)

Show a short-lived notification in the footer of a display.

```
view/notify <Display> <Message> [--level=<Level>] [--duration=<Seconds>]
```

Options
| Option     | Values                                | Default | Description                                      |
| ---------- | ------------------------------------- | ------- | ------------------------------------------------ |
| `level`    | `info`, `success`, `warning`, `error` | `info`  | Sets the color of the notification.              |
| `duration` | `0.1` to `30` seconds                   | `3`     | How long the notification stays on the display.  |

**Example**

```ms title="Terminal"
view/notify "Cockpit:1" "Docking complete" --level=success --duration=5;
```

```ms title="Mother GUI > Custom Data"
[menu:MainMenu]
Hangar=
.Open=door/open "Hangar Door"; view/notify self "Hangar door opening" --level=success
```

### view/select

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-select)

Run the selected menu item or enter the selected menu group.

```
view/select <Display>
```

```ms title="Terminal"
view/select "Bridge LCD";
```

### view/up

[![Static Badge](https://img.shields.io/badge/View_Module-Mother_GUI-red?color=red)](MotherGUI/Commands.md#view-up)

Move the cursor up on a display.

```
view/up <Display>
```

```ms title="Terminal"
view/up "Bridge LCD";
```

:::

## AutoLCD
[![Static Badge](https://img.shields.io/badge/AutoLCD_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/AutoLCDModule.md)&nbsp;


:::tip Automatic LCDs 2 is an amazing script!
MMaster's script is in every one of my ships, and it should be in yours too! Think of Autolcds as the *show*, and Mother as the *tell*.

[![Static Badge](https://img.shields.io/badge/View%20Script%20On%20Steam%20Workshop-2b3645?logo=steam)](https://steamcommunity.com/sharedfiles/filedetails/?id=822950976)
:::

::: tabs

@tab Commands

### autolcd/print

Copy a view from the `[autolcd]` section of the Mother OS custom data to a screen for [Automatic LCDs 2](https://steamcommunity.com/sharedfiles/filedetails/?id=822950976) to render.

```
autolcd/print <Screen|Group>[:SurfaceIndex] <View>
```

**Example**

```ms title="Mother OS > Custom Data"
[autolcd]
PowerView=
| Power {T:*}
| Working {TG:Batteries}
```

```ms title="Terminal"
autolcd/print "Pilot Cockpit:1" PowerView;
```

### autolcd/clear

Remove the Automatic LCDs 2 configuration from a screen.

```
autolcd/clear <Screen|Group>[:SurfaceIndex]
```

```ms title="Terminal"
autolcd/clear "Pilot Cockpit:1";
```

:::

## Doors
[![Static Badge](https://img.shields.io/badge/Door_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/DoorModule.md)

:::: tabs

@tab Commands

### door/open
Open a door or group of doors.
```
door/open <Door|Group>
```

### door/close
Close a door or group of doors.
```
door/close <Door|Group>
```

### door/toggle
Toggle the open state of a door or group of doors.
```
door/toggle <Door|Group>
```

@tab Hooks

|Key            | Trigger                               |
|-              |-                                      |
| `onOpen`      | Activated when a door is fully open.      |
| `onOpening`    | Activated when a door is opening.    |
| `onClose`     | Activated when a door is fully closed.    |
| `onClosing`   | Activated when a door is closing.    |

**Example**

```ms title="OuterDoor > Custom Data"
[hooks]
onOpen=wait 10; door/close this;
onClose=vent/pressurize AirlockVent; wait 2; light/blink "Airlock Light" off;
```

:::tip
You can use `this` to refer to the block itself when targeting it from within its own custom data.
:::

@tab Properties

Compare with an operator and a value, ie. `status == open`. A group of doors matches when any door does. Learn more about [door properties](IngameScript/Modules/Extension/DoorModule.md#properties).

| Property | Description |
|-|-|
| `status` | `open`, `opening`, `closed` or `closing`. |

```ms title="Programmable Block > Custom Data"
[commands]
HangarLights=
| if "Hangar Door" status == open;
|   block/on "Hangar Lights";
| else;
|   block/off "Hangar Lights";
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `open` | The door is fully open. |
| `opening` | The door is opening. |
| `closed` | The door is fully closed. |
| `closing` | The door is closing. |

```ms title="Programmable Block > Custom Data"
[commands]
HangarDoor=
| if "Hangar Door" open;
|   door/close "Hangar Door";
| else;
|   door/open "Hangar Door";
| end;
```

::::

## Flight Control System
[![Static Badge](https://img.shields.io/badge/Flight_Control_Module-Mother_Autopilot_System-red?color=red)](MotherAutopilotSystem/Modules/FlightControlModule.md)

::: tabs

@tab Commands
### fcs/start
Engage the autopilot system, enabling the grid to fly autonomously if a [flight plan](MotherAutopilotSystem/Modules/FlightPlanningModule.md) is loaded.
```
fcs/start [--options]
```
Options
<!-- table of cli options -->
| Option  | Values  | Unit | Description                        |
| ------- | ------- | ---- | ---------------------------------- |
| `speed` | 0 - max | m/s  | Set the maximum speed of the grid. |

```ms title="Terminal"
fcs/start --speed=5;
```

### fcs/stop
Disengage remote or direct autopilot and release flight controls. This does not
guarantee an immediate halt.

```ms title="Terminal"
fcs/stop
```

@tab Properties

Use `grid` as the target, which is the grid's controller (a cockpit or remote control), ie. `grid altitude < 100`. Mother OS and Mother GUI can use them too when MAPS runs on the same construct. Learn more about [flight control properties](MotherAutopilotSystem/Modules/FlightControlModule.md#properties).

| Property | Description |
|-|-|
| `speed` | The speed of the grid in m/s. |
| `gravity` | The strength of the planet's gravity in m/s². It is about 9.8 at 1 g, and `0` in space. |
| `altitude` | The height above the planet's surface in metres. It has no value in space, so a condition on it is false there. |

```ms title="Mother OS > Custom Data"
[commands]
SpeedWarning=
| if grid speed > 30;
|   light/color "Speed Light" red;
| else;
|   light/color "Speed Light" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `moving` | The grid is faster than 0.1 m/s. |
| `stopped` | The grid is not faster than 0.1 m/s. |
| `inspace` | There is no gravity (`gravity == 0`). |
| `ingravity` | There is gravity (`gravity != 0`). |

```ms title="Mother OS > Custom Data"
[rules]
Atmosphere=
| when grid inspace --for=3;
|   block/off "Atmospheric Thrusters";
|   block/on "Hydrogen Thrusters";
| else;
|   block/on "Atmospheric Thrusters";
|   block/off "Hydrogen Thrusters";
```

:::

## Flight Planning

[![Static Badge](https://img.shields.io/badge/Flight_Planning_Module-Mother_Autopilot_System-red?color=red)](MotherAutopilotSystem/Modules/FlightPlanningModule.md)

::: tabs

@tab Commands

### fp/set

Set the active flight plan in the navigation system. Combine with [`fcs/start`](#flight-control-system) to begin flying.

```
fp/set <FlightPlanString>
```


:::

## Gas Tanks
[![Static Badge](https://img.shields.io/badge/Gas_Tank_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/GasTankModule.md)

::: tabs

@tab Commands

### tank/stockpile
Set the Tank `Stockpile` to `on`.
```
tank/stockpile <Tank|Group> [--options]
```

### tank/share
Set the Tank `Stockpile` to `off`. The tank is now sharing its contents with your grid.
```
tank/share <Tank|Group> [--options]
```

### tank/toggle
Toggle the Tank `Stockpile` between `on` and `off`.
```
tank/toggle <Tank|Group> [--options]
```

@tab Properties

Compare with an operator and a value, ie. `fill < 25%`. A group of tanks is compared by its average fill. Learn more about [gas tank properties](IngameScript/Modules/Extension/GasTankModule.md#properties).

| Property | Description |
|-|-|
| `fill` | How full the tank is as a ratio, from `0` to `1`. Compare with a percentage, ie. `fill < 25%`. |
| `stockpile` | `1` when the tank is stockpiling, `0` when it is sharing. |

```ms title="Programmable Block > Custom Data"
[commands]
FuelCheck=
| if "Hydrogen Tanks" fill < 25%;
|   light/color "Fuel Light" red;
| else;
|   light/color "Fuel Light" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `low` | Fill is under 15%. Has a 5% buffer. |
| `critical` | Fill is under 10%. Has a 3% buffer. |
| `empty` | Fill is under 2%. |
| `full` | Fill is over 98%. |
| `stockpiling` | The tank is stockpiling. |

```ms title="Programmable Block > Custom Data"
[rules]
FuelLow=
| when "Hydrogen Tanks" low;
|   light/color "Fuel Light" red;
| else;
|   light/color "Fuel Light" green;
```

:::

## Attitude Module
<!-- [Attitude Module](IngameScript/Modules/Extension/GyroscopeModule.md) -->

[![Static Badge](https://img.shields.io/badge/Attitude_Module-Mother_Autopilot_System-red?color=red)](MotherAutopilotSystem/Modules/AttitudeModule.md)

::: tabs

@tab Commands

### yaw

Rotate the grid by a relative yaw angle in degrees.

```ms title="Terminal"
yaw 45;
```

### pitch

Rotate the grid by a relative pitch angle in degrees.

```ms title="Terminal"
pitch -15;
```

### roll

Rotate the grid by a relative roll angle in degrees.

```ms title="Terminal"
roll 90;
```

### gyro/face
Face the grid towards a **GPS Waypoint**.
```
gyro/face <GPS Waypoint>
```

**Example**

```ms title="Terminal"
gyro/face GPS:TopSecretBase:211.78:-52.93:59.19:#FF75C9F1:
```


:::

## MAPS Propulsion

[Propulsion Module](MotherAutopilotSystem/Modules/PropulsionModule.md)

### propulsion/thrust

Set thrust override on matching thrusters. The amount is a percentage (`50` or
`50%`) or a force ending with uppercase `N` (`1000N`). There are no command-specific options.

```ms title="Terminal"
propulsion/thrust "Forward Thrusters" 25%;
propulsion/thrust "Forward Thrusters" 0;
```

This is provided by MAPS, separately from Mother OS's `thruster/thrust`.

## Hinges
[![Static Badge](https://img.shields.io/badge/Hinge_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/HingeModule.md)

::: tabs

@tab Commands

### hinge/rotate
Rotate a hinge or group of hinges to a specific angle between -90 degrees and 90 degrees.
```
hinge/rotate <Hinge|Group> <Angle> [--options]
```

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `speed` | [-5.0, 5.0] | RPM  | Set the speed of the hinge. Negative values will reverse the hinge. Default is 1 RPM. |
| `add` | `true`, `false` | `bool`  | Indicates that the provided angle should be *added* to the current angle. Allows incremental changes to angle. |
| `sub` | `true`, `false` | `bool`  | Indicates that the provided angle should be *subtracted* from the current angle. Allows decremental changes to angle. |
| `share` |  |  | Indicates that the angle should be shared across all hinges in the group. This means that if you have 3 hinges in a group and set an angle of 90 degrees with sharing enabled, each hinge will rotate to 30 degrees. If sharing is disabled, each hinge will rotate to the full 90 degrees. |

### hinge/ulimit
Set the upper angle limit of a hinge or group of hinges.
```
hinge/ulimit <Hinge|Group> <Angle>
```

### hinge/llimit
Set the lower angle limit of a hinge or group of hinges.
```
hinge/llimit <Hinge|Group> <Angle>
```

### hinge/lock
Lock a hinge or group of hinges.
```
hinge/lock <Hinge|Group>
```
Options
<!-- table of cli options -->
| Option | Values |Unit| Description |
| --- | --- | -- |-- |
| `stop` | **false**, true | bool | Set the hinge's velocity to 0 when locking. |

### hinge/unlock
Unlock a hinge or group of hinges.
```
hinge/unlock <Hinge|Group>
```

### hinge/reset
Reset a hinge or group of hinges to their original position (0 degrees).
```
hinge/reset <Hinge|Group>
```

### hinge/attach
Attach the head of a hinge or group of hinges.
```
hinge/attach <Hinge|Group>
```

### hinge/detach
Detach the head of a hinge or group of hinges.
```
hinge/detach <Hinge|Group>
```

### hinge/speed
Set the speed of a hinge or group of hinges in RPM.
Use `--share` to divide the requested speed evenly across the matching hinges.
```
hinge/speed <hinge|Group> <Speed> <Options>
```

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `free`  | `true`, `false` | `bool `    | Indicates whether the hinge should be free to rotate or not. Default is `false`. |
| `add` | `true`, `false` | `bool`  | Indicates that the provided speed should be *added* to the current speed. Allows incremental changes to speed. |
| `sub` | `true`, `false` | `bool`  | Indicates that the provided speed should be *subtracted* from the current speed. Allows decremental changes to speed. |

@tab Hooks

|Key                | Trigger                               |
|-                  |-                                      |
| `onMoving`      | Activated when a hinge is put into motion by the [`hinge/rotate`](#rotate) command.    |
| `onStop`      | Activated when a hinge stops from the [`hinge/rotate`](#rotate) command.      |
| `onAttach`      | Activated when a hinge head is attached.      |
| `onDetach`      | Activated when a hinge head is detached.      |

**Example**

```ms title="DoorHinge > Custom Data"
[hooks]
onMoving=light/color "Hinge Indicator" green;
onStop=light/color "Hinge Indicator" red;
```

@tab Properties

Compare with an operator and a value, ie. `angle > 80`. Learn more about [hinge properties](IngameScript/Modules/Extension/HingeModule.md#properties).

| Property | Description |
|-|-|
| `angle` | The current angle of the hinge in degrees. A group is compared by its average. |
| `locked` | `1` when the hinge is locked, `0` when unlocked. |
| `attached` | `1` when the hinge head is attached, `0` when detached. |

```ms title="Programmable Block > Custom Data"
[commands]
WingCheck=
| if WingHinge angle > 80;
|   light/color "Wing Light" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `locked` | The hinge is locked. |
| `unlocked` | The hinge is unlocked. |
| `attached` | The hinge head is attached. |
| `detached` | The hinge head is detached. |

```ms title="Programmable Block > Custom Data"
[commands]
WingLock=
| if WingHinge unlocked;
|   hinge/lock WingHinge;
| end;
```

:::

## Jump Drives
[![Static Badge](https://img.shields.io/badge/Jump_Drive_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/JumpDriveModule.md)

The Jump Drive module adds conditions only. It does not add any commands.

::: tabs

@tab Properties

Compare with an operator and a value, ie. `charge < 25%`. A group of jump drives is compared by its average charge. Learn more about [jump drive properties](IngameScript/Modules/Extension/JumpDriveModule.md#properties).

| Property | Description |
|-|-|
| `charge` | The stored charge as a ratio, from `0` to `1`. Compare with a percentage, ie. `charge < 25%`. |
| `status` | `ready`, `charging` or `jumping`. |

```ms title="Programmable Block > Custom Data"
[commands]
JumpCheck=
| if "Jump Drives" charge > 90%;
|   light/color "Jump Light" green;
| else;
|   light/color "Jump Light" yellow;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `charging` | The jump drive is charging. |
| `jumping` | The jump drive is jumping. |
| `low` | Charge is under 20%. Has a 5% buffer. |
| `critical` | Charge is under 10%. Has a 3% buffer. |
| `empty` | Charge is under 2%. |
| `full` | Charge is over 98%. |
| `ready` | Charge is over 99%. As a predicate on a jump drive, `ready` means charge, not `status`. |

```ms title="Programmable Block > Custom Data"
[commands]
JumpStatus=
| if "Jump Drives" ready;
|   light/color "Jump Light" green;
| elseif "Jump Drives" charging;
|   light/color "Jump Light" yellow;
| end;
```

:::

## Merge Blocks
[![Static Badge](https://img.shields.io/badge/Merge_Block_Module-Mother_Core-red?color=red)](IngameScript/Modules/Core/MergeBlockModule.md)

::: tabs

@tab Commands

This module does not have any commands.

@tab Hooks

|Key                | Trigger                                       |
|-                  |-                                              |
| `onMerge`          | Run when a merge block locks (merges with another block).         |
| `onUnmerge`        | Run when a merge block unlocks (separates from another block).        |

**Example**

```ms title="RampMergeBlock > Custom Data"
[hooks]
onMerge=light/color "Ramp Light" green;
onUnmerge=light/color "Ramp Light" red;
```

:::

## Landing Gear
[![Static Badge](https://img.shields.io/badge/Landing_Gear_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/LandingGearModule.md)

::: tabs

@tab Commands

### gear/lock
Lock a Landing Gear or group of Landing Gear.
```
gear/lock <LandingGear|Group>
```

### gear/unlock
Unlock a Landing Gear or group of Landing Gear.
```
gear/unlock <LandingGear|Group>
```

### gear/toggle
Toggle the lock state of a Landing Gear or group of Landing Gear between `Locked` nad `Unlocked`.
```
gear/toggle <LandingGear|Group>
```

  ::: note
  For more info about Landing Gear states, see [LandingGearMode](https://github.com/malware-dev/MDK-SE/wiki/SpaceEngineers.Game.ModAPI.Ingame.LandingGearMode) in MDK-SE.
  :::

### gear/auto
Set the AutoLock state of a Landing Gear or group of Landing Gear.
```
gear/auto <LandingGear|Group> <true|false>
```

@tab Hooks

|Key                | Trigger                               |
|-                  |-                                      |
| `onLock`          | Run when a landing gear block locks.       |
| `onUnlock`        | Run when a landing gear block unlocks.     |
| `onReady`         | Run when a landing gear block is ready to lock.     |

**Example**

```ms title="MainGear > Custom Data"
[hooks]
onLock=light/color "Landing Light" green;
onUnlock=light/color "Landing Light" red;
```

@tab Properties

Compare with an operator and a value, ie. `status == readytolock`. Learn more about [landing gear properties](IngameScript/Modules/Extension/LandingGearModule.md#properties).

| Property | Description |
|-|-|
| `status` | `unlocked`, `readytolock` or `locked`. |

```ms title="Programmable Block > Custom Data"
[commands]
Land=
| if "Landing Gear" status == readytolock;
|   gear/lock "Landing Gear";
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `ready` | The gear is ready to lock (`status == readytolock`). |
| `locked` | The gear is locked. |
| `unlocked` | The gear is unlocked. |

```ms title="Programmable Block > Custom Data"
[commands]
Land=
| if "Landing Gear" ready;
|   gear/lock "Landing Gear";
| elseif "Landing Gear" locked;
|   light/color "Landing Light" green;
| end;
```

:::

## Lights
[![Static Badge](https://img.shields.io/badge/Light_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/LightModule.md)

::: tabs

@tab Commands

### light/color

Set the color of a light or group of lights. The color of the light is RGB ie. `255,255,255`.

```
light/color <Light|Group> <color>
```

You have access to the following colors which may be used in place of their RGB or Hex values:

|Name                                                   | RGB         | Hexidecimal   |
|---                                                    |---          | ---           |
|![red](https://img.shields.io/badge/red-FF0000)        |255,0,0      | #FF0000        |
|![green](https://img.shields.io/badge/green-00FF00)    |0,255,0      | #00FF00        |
|![blue](https://img.shields.io/badge/blue-0000FF)      |0,0,255      | #0000FF        |
|![yellow](https://img.shields.io/badge/yellow-FFFF00)  |255,255,0    | #FFFF00        |
|![orange](https://img.shields.io/badge/orange-FFA500)  |255,165,0    | #FFA500        |
|![cyan](https://img.shields.io/badge/cyan-00FFFF)      |0,255,255    | #00FFFF        |
|![magenta](https://img.shields.io/badge/magenta-FF00FF)|255,0,255    | #FF00FF        |
|![white](https://img.shields.io/badge/white-FFFFFF)    |255,255,255  | #FFFFFF        |
|![black](https://img.shields.io/badge/black-000000)    |0,0,0        | #000000        |

**Example**

```ms title="Terminal"
; by name
light/color LandingLight red;
; by RGB
light/color LandingLight 255,0,0;
; by Hex
light/color LandingLight #FF0000;
```

### light/blink
Make a light blink at an interval in seconds.

```
light/blink <Light|Group> <interval> [--options]
```

You have access to several blinks which may be used instead of the value in seconds:

| Name         | Blink Interval (s)  | Blink Length (%)    | Blink Offset (%)  | Example                                                                 |
|--------------|:---------------:|:---------------:|:--------------------:|------------------------------------------------------------------------|
| `off `        | 0             | 0            | 0                 | ![off-red](IngameScript/Assets/Blinks/off_blink_red.gif) ![off-green](IngameScript/Assets/Blinks/off_blink_green.gif) ![off-blue](IngameScript/Assets/Blinks/off_blink_blue.gif) |
| `slow `        | 3             | 30            | 0                 | ![slow-red](IngameScript/Assets/Blinks/slow_blink_red.gif) ![slow-green](IngameScript/Assets/Blinks/slow_blink_green.gif) ![slow-blue](IngameScript/Assets/Blinks/slow_blink_blue.gif) |
| `med`          | 1             | 50            | 0                 | ![med-red](IngameScript/Assets/Blinks/med_blink_red.gif) ![med-green](IngameScript/Assets/Blinks/med_blink_green.gif) ![med-blue](IngameScript/Assets/Blinks/med_blink_blue.gif)     |
| `fast`         | 0.25          | 50            | 0                 | ![fast-red](IngameScript/Assets/Blinks/fast_blink_red.gif) ![fast-green](IngameScript/Assets/Blinks/fast_blink_green.gif) ![fast-blue](IngameScript/Assets/Blinks/fast_blink_blue.gif) |


#### Options

| Option  | Values     | Unit | Description                                                         |
| ------- | :----------: | ---- | ------------------------------------------------------------------- |
| `length` | 0 - 1 | int  | Set the blink length of the light. Default is 0.5 (50%). |
| `offset` | 0 - 1 | int  | Set the blink offset of the light. Default is 0 (0%). |

**Example**

```ms title="Terminal"
; using preset
light/blink SignalLight slow;

; using values and options
light/blink SignalLight 3 --length=0.3 --offset=0;
```
### light/intensity

Set the intensiity of a light or group of lights. The intensity is a value between 0 and 1, where 0 is off and 1 is full brightness.

```
light/intensity <Light|Group> <Intensity> [--options]
```

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `add` | `true`, `false` | `bool`  | Indicates that the intensity should be *added* to the current intensity. Allows incremental changes to intensity. |
| `sub` | `true`, `false` | `bool`  | Indicates that the intensity should be *subtracted* from the current intensity. Allows decremental changes to intensity. |

### light/reset

Reset a light or group of lights to white and cease any blinking.

```
light/reset <Light|Group>
```

:::

## Local Storage

::: tabs

@tab Commands

### get
Get a value stored in LocalStorage.
```
get <key>
```

### set
Set a value in LocalStorage.
```
set <key> <value>
```

  ::: note
  The `set` command provides no practical use to players at this time.
  :::

:::

## Pistons
[![Static Badge](https://img.shields.io/badge/Piston_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/PistonModule.md)

::: tabs

@tab Commands

### piston/distance
Extend or retract a piston to a specific distance.
```
piston/distance <Piston> <Distance> [--options]
```

  ::: note
  Small grid pistons have a maximum distance of **2 meters**, while large grid pistons have a maximum distance of **10 meters**.
  :::

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `add` | `true`, `false` | `bool`  | Indicates that the distance should be *added* to the current distance. Allows incremental changes to distance. |
| `sub` | `true`, `false` | `bool`  | Indicates that the distance should be *subtracted* from the current distance. Allows decremental changes to distance. |
| `speed` | number | m/s | Movement speed for the requested distance. |
| `share` |  |   | Indicates that the distance should be shared across all pistons in the group. This means that if you have 4 pistons in a group and set a distance of 2 meters with sharing enabled, each piston will extend to 0.5 meters. If sharing is disabled, each piston will extend to the full 2 meters. |

### piston/ulimit
Set the upper limit of a piston or group of pistons.
```
piston/ulimit <Piston|Group> <Limit>
```

### piston/llimit
Set the lower limit of a piston or group of pistons.
```
piston/llimit <Piston|Group> <Limit>
```

### piston/stop
Stop a piston while in motion. Note that pistons do not lock like a Rotor or Hinge.
```
piston/stop <Piston|Group>
```

### piston/attach
Attach the head of a piston or group of pistons.
```
piston/attach <Piston|Group>
```

### piston/detach
Detach the head of a piston or group of pistons.
```
piston/detach <Piston|Group>
```

### piston/reset
Reset a piston to its original position (0 meters).
```
piston/reset <Piston>
```

### piston/speed
Set the speed of a piston or group of pistons in m/s.
Use `--share` to divide the requested speed evenly across the matching pistons.
```
piston/speed <piston|Group> <Speed> <Options>
```

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `add` | `true`, `false` | `bool`  | Indicates that the provided speed should be *added* to the current speed. Allows incremental changes to speed. |
| `sub` | `true`, `false` | `bool`  | Indicates that the provided speed should be *subtracted* from the current speed. Allows decremental changes to speed. |

@tab Hooks

|Key            | Trigger                               |
|-              |-                                      |
| `onExtending`      | Activated when a piston is extending.    |
| `onExtended`      | Activated when a piston is fully extended.      |
| `onRetracting`     | Activated when a piston is retracting.    |
| `onRetracted`   | Activated when a piston is fully retracted.    |
| `onAttach`      | Activated when a piston head is attached.      |
| `onDetach`      | Activated when a piston head is detached.      |


**Example**

Imagine our piston is connected to a fuel boom:

```ms title="FuelBoomPiston > Custom Data"
[hooks]
onExtending=light/blink "Fuel Boom Light" fast;
onRetracted=light/blink "Fuel Boom Light" off;
```

@tab Properties

Compare with an operator and a value, ie. `position > 8`. Learn more about [piston properties](IngameScript/Modules/Extension/PistonModule.md#properties).

| Property | Description |
|-|-|
| `position` | The current extension of the piston in metres. A group is compared by its average. |
| `status` | `extending`, `extended`, `retracting`, `retracted` or `stopped`. |
| `attached` | `1` when the piston head is attached, `0` when detached. |

```ms title="Programmable Block > Custom Data"
[commands]
BoomCheck=
| if FuelBoomPiston position > 8;
|   light/color "Fuel Boom Light" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `extending` | The piston is extending. |
| `extended` | The piston is fully extended. |
| `retracting` | The piston is retracting. |
| `retracted` | The piston is fully retracted. |
| `stopped` | The piston is stopped. |
| `attached` | The piston head is attached. |
| `detached` | The piston head is detached. |

```ms title="Programmable Block > Custom Data"
[commands]
BoomStatus=
| if FuelBoomPiston extended;
|   light/color "Fuel Boom Light" green;
| elseif FuelBoomPiston retracted;
|   light/color "Fuel Boom Light" red;
| end;
```

:::

## Programmable Block
[![Static Badge](https://img.shields.io/badge/Programmable_Block_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/ProgrammableBlockModule.md)

::: tabs

@tab Commands

### pb/run
Run a programmable block with an optional argument.

```
pb/run <ProgrammableBlock|Group> <argument> [--options]
```

**Example**

We have [Whip's Subgrid Thruster Manager](https://steamcommunity.com/sharedfiles/filedetails/?id=757123653) installed on another Programmable block named `PB.ThrusterManager`. It is particularly helpful when using thrusters on subgrids.
```ms title="Terminal"
pb/run "PB.ThrusterManager" dampeners_on;
```

:::

## Rotors
[![Static Badge](https://img.shields.io/badge/Rotor_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/RotorModule.md)

::: tabs

@tab Commands

### rotor/rotate
Rotate a rotor or group of rotors to a specific angle between -360 and 360 degrees. 
```
rotor/rotate <Rotor|Group> <Angle> [--options]
```

Options
| Option  | Values     | Unit | Description                                                                             |
| ------- | ---------- | ---- | -------------------------------------------------------------------                     |
| `speed` | [-5.0, 5.0] | RPM  | Set the speed of the rotor. Negative values will reverse the hinge. Default is 1 RPM. |
| `add` | `true`, `false` | `bool`  | Indicates that the provided angle should be *added* to the current angle. Allows incremental changes to angle. |
| `sub` | `true`, `false` | `bool`  | Indicates that the provided angle should be *subtracted* from the current angle. Allows decremental changes to angle. |
| `share` |  |  | Indicates that the angle should be shared across all rotors in the group. This means that if you have 3 rotors in a group and set an angle of 90 degrees with sharing enabled, each rotor will rotate to 30 degrees. If sharing is disabled, each rotor will rotate to the full 90 degrees. |

### rotor/ulimit
Set the upper angle limit of a rotor or group of rotors.
```
rotor/ulimit <Rotor|Group> <Angle>
```

### rotor/llimit
Set the lower angle limit of a rotor or group of rotors.
```
rotor/llimit <Rotor|Group> <Angle>
```


### rotor/lock
Lock a rotor or group of rotors.
```
rotor/lock <Rotor|Group>
```
Options
<!-- table of cli options -->
| Option | Values |Unit| Description |
| --- | --- | -- |-- |
| `stop` | **true**, false | bool | Set the rotor's velocity to 0 when locking. Use `--stop=false` to retain the velocity setting. |

### rotor/unlock
Unlock a rotor or group of rotors.
```
rotor/unlock <Rotor|Group>
```

### rotor/reset
Reset a rotor or group of rotors to their original position (0 degrees).
```
rotor/reset <Rotor|Group>
```

### rotor/attach
Attach the head of a rotor or group of rotors.
```
rotor/attach <Rotor|Group>
```

### rotor/detach
Detach the head of a rotor or group of rotors.
```
rotor/detach <Rotor|Group>
```

### rotor/speed
Set the speed of a rotor or group of rotors in RPM.
Use `--share` to divide the requested speed evenly across the matching rotors.
```
rotor/speed <Rotor|Group> <Speed> <Options>
```

Options
| Option  | Values     | Unit | Description                                                         |
| ------- | ---------- | ---- | ------------------------------------------------------------------- |
| `free`  | `true`, `false` | `bool `    | Indicates whether the rotor should be free to rotate or not. Default is `false`. |
| `add` | `true`, `false` | `bool`  | Indicates that the provided speed should be *added* to the current speed. Allows incremental changes to speed. |
| `sub` | `true`, `false` | `bool`  | Indicates that the provided speed should be *subtracted* from the current speed. Allows decremental changes to speed. |

@tab Hooks

|Key            | Trigger                               |
|-              |-                                      |
| `onMoving`      | Activated when a rotor is put into motion by the [`rotor/rotate`](#rotate) command.    |
| `onStop`      | Activated when a rotor stops from the [`rotor/rotate`](#rotate) command.      |
| `onAttach`      | Activated when a rotor head is attached.      |
| `onDetach`      | Activated when a rotor head is detached.      |

**Example**

```ms title="TurretRotor > Custom Data"
[hooks]
onLock=light/color "Turret Status" red;
onUnlock=light/color "Turret Status" green;
```

@tab Properties

Compare with an operator and a value, ie. `angle > 90`. Learn more about [rotor properties](IngameScript/Modules/Extension/RotorModule.md#properties).

| Property | Description |
|-|-|
| `angle` | The current angle of the rotor in degrees. A group is compared by its average. |
| `locked` | `1` when the rotor is locked, `0` when unlocked. |
| `attached` | `1` when the rotor head is attached, `0` when detached. |

```ms title="Programmable Block > Custom Data"
[commands]
TurretCheck=
| if TurretRotor angle > 90;
|   light/color "Turret Status" green;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `locked` | The rotor is locked. |
| `unlocked` | The rotor is unlocked. |
| `attached` | The rotor head is attached. |
| `detached` | The rotor head is detached. |

```ms title="Programmable Block > Custom Data"
[rules]
TurretStatus=
| when TurretRotor locked;
|   light/color "Turret Status" green;
| else;
|   light/color "Turret Status" red;
```

:::


## Screens
See the [Displays](#displays) section above.

 
## Sensors
[![Static Badge](https://img.shields.io/badge/Sensor_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/SensorModule.md)

::: tabs

@tab Hooks

|Key                | Trigger                                       |
|-                  |-                                              |
| `onDetect`          | Run when a Sensor block detects an entity.       |
| `onClear`        | Run when a Sensor block does not detect an entity.     |

**Example**

Imagine our Sensor has a status light we want to view elsewhere:

```ms title="LandingPadSensor > Custom Data"
[hooks]
onDetect=light/blink "Landing Pad Light" fast;
onClear=light/blink "Landing Pad Light" off;
```

@tab Properties

Compare with an operator and a value, ie. `distance > 100`. Learn more about [sensor properties](IngameScript/Modules/Extension/SensorModule.md#properties).

| Property | Description |
|-|-|
| `detected` | `1` when the sensor detects an entity, `0` when it does not. |
| `distance` | The distance in metres to the last detected entity, or `-1` if none. A condition such as `distance < 100` is also true when the sensor is clear. |

```ms title="Programmable Block > Custom Data"
[commands]
PadCheck=
| if LandingPadSensor distance > 100;
|   light/color "Landing Pad Light" yellow;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `detected` | The sensor detects an entity. |
| `clear` | The sensor does not detect an entity. |

```ms title="Programmable Block > Custom Data"
[rules]
PadStatus=
| when LandingPadSensor detected;
|   light/color "Landing Pad Light" red;
| else;
|   light/color "Landing Pad Light" green;
```

:::

## Separation Charges
[![Static Badge](https://img.shields.io/badge/Separation_Charge_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/SeparationChargeModule.md)

::: tabs

@tab Commands

### charge/detach
Detonate and remove separation charges. A group or tag acts on every matched block with a separation component.

```
charge/detach <Block|Group|Tag>
```

**Example**

Name the charge attaching your cargo pod `Cargo Pod Charge`, then detonate it to release the pod:

```ms title="Terminal"
charge/detach "Cargo Pod Charge";
```

See the [Separation Charge Module](IngameScript/Modules/Extension/SeparationChargeModule.md) for details.

:::

## Sorters
[![Static Badge](https://img.shields.io/badge/Sorter_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/SorterModule.md)

::: tabs

@tab Commands

### sorter/drain
Set the drain all state of the sorter or group of sorters.
```
sorter/drain <Sorter|Group> true|false
```

**Example**

Turn on `DrainAll`
```ms title="Terminal"
sorter/drain "Gravel Exhaust" true
```

Turn off `DrainAll`
```ms title="Terminal"
sorter/drain VerticalFarmHarvester false
```

### sorter/mode
Set the sorter mode. Existing filters are kept.
```
sorter/mode <Sorter|Group> <whitelist|blacklist>
```

**Example**

```ms title="Terminal"
sorter/mode "Cargo Sorter" blacklist
```

### sorter/add
Add items to the sorter's filter list. Items are `Type/Subtype` (e.g. `Ore/Iron`), or a type alone (e.g. `Ore`) to match every item of that type.
```
sorter/add <Sorter|Group> <Item> [<Item>...] [--options]
```

Options
| Option  | Values                   | Description                                                                 |
| ------- | ------------------------ | --------------------------------------------------------------------------- |
| `fresh` | `true`, `false`          | Clear the existing filter list before adding the items.                     |
| `mode`  | `whitelist`, `blacklist` | Set the sorter mode in the same command. If omitted, the mode is unchanged. |

At least one item is required unless `--fresh` or `--mode` is given.

**Example**

```ms title="Terminal"
; Add specific items
sorter/add "Cargo Sorter" Ore/Iron Ore/Stone

; Replace the filters and switch to a blacklist
sorter/add "Cargo Sorter" Ore/Stone Ore/Ice --fresh --mode=blacklist
```

### sorter/remove
Remove items from the sorter's filter list.
```
sorter/remove <Sorter|Group> <Item> [<Item>...]
```

**Example**

```ms title="Terminal"
sorter/remove "Cargo Sorter" Ore/Stone
```

### sorter/clear
Remove all items from the sorter's filter list. The mode is kept.
```
sorter/clear <Sorter|Group>
```

**Example**

```ms title="Terminal"
sorter/clear "Cargo Sorter"
```

:::

## Sound Blocks
[![Static Badge](https://img.shields.io/badge/Sound_Block_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/SoundBlockModule.md)

::: tabs

@tab Commands

### sound/play

Play the sound block:
```
sound/play <SoundBlock|Group>
```
Or, play the block with a specific sound:
```
sound/play <SoundBlock|Group> <sound>
```

See the [`sound/set`](#set) command for a list of available sounds.

### sound/stop

Stop the sound block from playing.
```
sound/stop <SoundBlock|Group>
```

### sound/set

Set the sound of the sound block.

```
sound/set <SoundBlock|Group> <sound>
```

You may use the sound as it appears in the sound block list or, for default sounds, using their ID below.

**Default Sounds**

| ID                                                 ||                      |                         |
|---------------------------|---------------------------|---------------------------|---------------------------|
| SoundBlockLightsOn        | SoundBlockLightsOff       | SoundBlockEnemyDetected   | SoundBlockObjectiveComplete |
| SoundBlockAlert1          | SoundBlockAlert2          | SoundBlockAlert3          | DroneLoopSmall            |
| DroneLoopMedium           | DroneLoopLarge            | DroneLoopHuge             | MusCalm_01                |
| MusCalm_02               | MusCalm_03               | MusCalm_04               | MusCalm_05                |
| MusCalm_06               | MusCalm_07               | MusCalm_08               | MusCalm_09                |
| MusCalm_10               | MusCalm_11               | MusCalm_12               | MusCalm_13                |
| MusMystery_01            | MusMystery_02            | MusMystery_03            | MusMystery_04             |
| MusMystery_05            | MusMystery_06            | MusMystery_07            | MusMystery_08             |
| MusBuild_01              | MusBuild_02              | MusBuild_03              | MusBuild_04               |
| MusBuild_05              | MusBuild_06              | MusBuild_07              | MusSpace_01               |
| MusSpace_02              | MusSpace_03              | MusSpace_04              | MusSpace_05               |
| MusSpace_06              | MusSpace_07              | MusSpace_08              | MusSpace_09               |
| MusSpace_10              | MusSpace_11              | MusSpace_12              | MusLightFight_01          |
| MusLightFight_02         | MusLightFight_03         | MusLightFight_04         | MusLightFight_05          |
| MusLightFight_06         | MusLightFight_07         | MusLightFight_08         | MusLightFight_09          |
| MusLightFight_10         | MusLightFight_11         | MusLightFight_12         | MusLightFight_13          |
| MusLightFight_14         | MusHeavyFight_01         | MusHeavyFight_02         | MusHeavyFight_03          |
| MusHeavyFight_04         | MusHeavyFight_05         | MusHeavyFight_06         | MusHeavyFight_07          |
| MusHeavyFight_08         | MusHeavyFight_09         | MusHeavyFight_10         | MusHeavyFight_11          |
| MusHeavyFight_12         | MusHeavyFight_13         | MusHeavyFight_14         | MusDanger_01              |
| MusDanger_02             | MusDanger_03             | MusDanger_04             | MusDanger_05              |
| MusDanger_06             | MusEarthlike_01          | MusEarthlike_02          | MusEarthlike_03           |
| MusEarthlike_04          | MusEarthlike_05          | MusEarthlike_06          | MusPlanet_01              |
| MusPlanet_02             | MusPlanet_03             | MusPlanet_04             | MusPlanet_05              |
| MusPlanet_06             | MusAlien_01              | MusAlien_02              | MusAlien_03               |
| MusAlien_04              | MusAlien_05              | MusFun                   | MusComp_01                |
| MusComp_02               | MusComp_03               | MusComp_04               | MusComp_05                |
| MusComp_06               | MusComp_07               | MusComp_08               | MusComp_09                |
| MusComp_10               | MusComp_11               | MusComp_12               | MusComp_13                |
| MusComp_14               | MusComp_15               | MusComp_16               | MusComp2_01               |
| MusComp2_02              | MusComp2_03              | MusComp2_04              | MusComp2_05               |
| MusComp2_06              | MusComp2_07              | MusComp2_08              | MusComp2_09               |
| MusComp2_10              | MusComp2_11              | MusComp2_12              | MusComp2_13               |
| MusComp2_14              | MusComp2_15              | MusComp2_16              | MusConcert_2              |
| MusConcert_3             | MusConcert_4             | MusConcert_5             | MusConcert_6              |
| MusConcert_7             | MusConcert_8             | MusConcert_9             | MusConcert_10             |


**Example**

```ms title="Terminal"
; default sound with sound id
sound/set MainSpeaker MusDanger_04;

; default sound with ingame name
sound/set MainSpeaker "Danger Music 04";

; other sound
sound/play MainSpeaker "Space Funk";
```

:::

## Thrusters
[![Static Badge](https://img.shields.io/badge/Thruster_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/ThrusterModule.md)

::: tabs

@tab Commands

### thruster/thrust
Set the thrust of a thruster or group of thrusters.
```
thruster/thrust <Thruster|Group> <valuePercent|valueNetwons> [--options]
```

  ::: important
  The command expects a value in **percent** by default.  To use Newtons, ensure you follow the value with an `N`. 
  :::

**Example**
```ms title="Terminal"
; Set the thruster's thruster override to 100%
thruster/thrust MainThruster 100;

; Set the thruster's thrust override to 10,000 Newtons
thruster/thrust MainThruster 10000N;
```

@tab Properties

Compare with an operator and a value, ie. `effectiveness < 50%`. A group of thrusters is compared by its average. Learn more about [thruster properties](IngameScript/Modules/Extension/ThrusterModule.md#properties).

| Property | Description |
|-|-|
| `effectiveness` | How much of its maximum thrust the thruster can currently produce, as a ratio from `0` to `1`. Atmospheric thrusters lose effectiveness as the air thins. |

```ms title="Programmable Block > Custom Data"
[commands]
ThrustCheck=
| if "Atmospheric Thrusters" effectiveness < 50%;
|   light/color "Thrust Light" yellow;
| end;
```

@tab Predicates

| Predicate | True when |
|-|-|
| `weak` | Effectiveness is under 30%. |

```ms title="Programmable Block > Custom Data"
[rules]
ThrustWarning=
| when "Atmospheric Thrusters" weak;
|   light/color "Thrust Light" red;
| else;
|   light/color "Thrust Light" green;
```

:::

## Timer Blocks
[![Static Badge](https://img.shields.io/badge/Timer_Block_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/TimerBlockModule.md)

::: tabs

@tab Commands

### timer/start
Start execution for a timer block or group of timer blocks
```
timer/start <Block|Group> [--options]
```

### timer/trigger
Trigger the immediate execution of a timer block or group of timer blocks.
```
timer/trigger <Block|Group> [--options]
```

### timer/stop
Stop execution of a timer block or group of timer blocks.

```
timer/stop <TimerBlock|Group> [--options]
```


:::

## Wheels
[![Static Badge](https://img.shields.io/badge/Wheel_Module-Mother_OS-red?color=red)](IngameScript/Modules/Extension/WheelModule.md)

::: tabs

@tab Commands

### wheel/height
Set the height offset of a wheel or group of wheels. The height offset controls the suspension position.

```
wheel/height <Wheel|Group> <Height> [--options]
```

Options
| Option  | Values          | Unit   | Description                                                         |
| ------- | --------------- | ------ | ------------------------------------------------------------------- |
| `add`   | `true`, `false` | `bool` | Indicates that the height should be *added* to the current height. Allows incremental changes to height. |
| `sub`   | `true`, `false` | `bool` | Indicates that the height should be *subtracted* from the current height. Allows decremental changes to height. |

**Example**

```ms title="Terminal"
; Set the front wheels to a height offset of -0.5m
wheel/height "Front Wheels" -0.5;

; Raise the rear wheels by 0.2m
wheel/height "Rear Wheels" 0.2 --add;

; Lower all wheels by 0.1m
wheel/height "All Wheels" 0.1 --sub;
```

### wheel/power
Set the power of a wheel or group of wheels as a percentage.

```
wheel/power <Wheel|Group> <Power%>
```

**Example**

```ms title="Terminal"
; Set all wheels to 50% power
wheel/power "All Wheels" 50;

; Set front wheels to full power
wheel/power "Front Wheels" 100;
```

### wheel/friction
Set the friction of a wheel or group of wheels as a percentage.

```
wheel/friction <Wheel|Group> <Friction%>
```

**Example**

```ms title="Terminal"
; Set all wheels to 75% friction
wheel/friction "All Wheels" 75;

; Reduce front wheel friction for drifting
wheel/friction "Front Wheels" 25;
```

### wheel/strength
Set the strength of a wheel or group of wheels as a percentage. Strength controls the suspension stiffness.

```
wheel/strength <Wheel|Group> <Strength%>
```

**Example**

```ms title="Terminal"
; Set all wheels to maximum strength
wheel/strength "All Wheels" 100;

; Soften rear suspension
wheel/strength "Rear Wheels" 40;
```

:::




