# Attitude Module
<!-- [< Modules](../Modules.md) -->

::: warning
This module is currently in development
:::

The attitude module allows the user to control gyroscopes on the grid, and actuate the grid to point in a specific direction using yaw, pitch, and roll.

[[toc]]

## Commands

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

These commands take one angle argument and operate on the ship's controller and
gyroscopes, not a named gyro block. They do not accept a block argument or options.

### gyro/face
Face the grid towards a **GPS Waypoint**.
```
gyro/face <GPS Waypoint>
```

**Example**

```ms title="Terminal"
gyro/face GPS:TopSecretBase:211.78:-52.93:59.19:#FF75C9F1:
```


