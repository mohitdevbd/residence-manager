# Residence Manager

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Room management](https://img.shields.io/badge/Room%20management-151815?style=flat-square)

Explore room occupancy, rent and tenant accounts in a two-room property dashboard built with React.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/residence-manager/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/residence-manager/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Residence Manager — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/residence-manager.jpg)](https://mohitdevbd.github.io/mohitdevbd/residence-manager/)

## Case study · Connecting a room to a tenant account

**The challenge**  
A small property owner switching between rooms and tenant records can lose track of which balance belongs to which occupant.

**Design decisions**  
I kept the example to two rooms and separated the property overview from the individual account. That makes room assignment and account details easy to compare.

**What you can verify**  
Review both rooms as the owner, then select the sample tenant. Compare the scope of each view without entering real names or rent records.

## Compare two perspectives

1. Open the owner view and inspect the two sample rooms.
2. Review the rent and tenant details associated with each room.
3. Use `01000000001` and `sample-only` to open the tenant view and see the account from that side.

> [!NOTE]
> The selector switches between fictional roles. It provides no access control for real tenant records. Use only sample information.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Application views](./App.tsx)
- [Data types](./types.ts)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
