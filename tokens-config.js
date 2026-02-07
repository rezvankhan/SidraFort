// tokens-config.js
// Token Configuration for SidraFort Wallet

// Default tokens for all supported networks
const DEFAULT_TOKENS = {
    97453: [ // SidraChain Mainnet
        {
            address: "0x0914BF761Af71F4A39DcE0E9ce71B7ed96c457E3",
            symbol: "FREEt",
            name: "Freelancium",
            decimals: 6,
            logo: "https://i.imgur.com/Lv6ZxuH.png",
            isCustom: false,
            verified: true,
            isStablecoin: false,
            category: "Utility"
        },
        {
            address: "0x1234567890123456789012345678901234567890",
            symbol: "SDA",
            name: "Sidra Digital Asset",
            decimals: 18,
            logo: "https://postimg.cc/0M8Fb0bD",
            isCustom: false,
            verified: true,
            isStablecoin: false,
            category: "Native"
        },
        {
            address: "0x2345678901234567890123456789012345678901",
            symbol: "USDT",
            name: "Tether USD",
            decimals: 6,
            logo: "https://cryptologos.cc/logos/tether-usdt-logo.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Stablecoin"
        },
        {
            address: "0x3456789012345678901234567890123456789012",
            symbol: "USDC",
            name: "USD Coin",
            decimals: 6,
            logo: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Stablecoin"
        },
        {
            address: "0x4567890123456789012345678901234567890123",
            symbol: "DAI",
            name: "Dai Stablecoin",
            decimals: 18,
            logo: "https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Stablecoin"
        },
        {
            address: "0x9B61324f0beE10f4624FE6E75c60943b73125e81",
            symbol: "ARMS",
            name: "Sidra Aram Travel",
            decimals: 18,
            logo: "https://i.postimg.cc/8zqLg5WX/ARMS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Stablecoin"
        },
        {
            address: "0x2cE9e7c168035D61cc3a3655949C147c063EeCc4",
            symbol: "SMAf",
            name: "Smart Finance Mentorship",
            decimals: 18,
            logo: "https://i.postimg.cc/ZKQw0Jpr/SMAf.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xE1a8FfD7280D5A278A9E8c6daFf6d391b59081B4",
            symbol: "GLNs",
            name: "Global Logistics Network",
            decimals: 18,
            logo: "https://i.postimg.cc/CMPBV5px/GLNs.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x3Acd3c10d4C080ace3662153913833081684cBB8",
            symbol: "FBAY",
            name: "FALCONBAY",
            decimals: 18,
            logo: "https://https://i.postimg.cc/ZRJBJyqr/FBAY.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x3BDC0adbA5ac8F68b977266ef308243443886CEa",
            symbol: "EWM",
            name: "Ewave Market",
            decimals: 18,
            logo: "https://i.postimg.cc/bwWrYxk0/EWM.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x983428b824D8462De6240bA19e790Bbf19703f33",
            symbol: "VPA",
            name: "VPAWord",
            decimals: 18,
            logo: "https://i.postimg.cc/Gtx4BFXZ/VPA.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xBCdA8739687C12EEc3206d8AEC80c32a3C545Ae9",
            symbol: "HEC",
            name: "Halal Ecommerce",
            decimals: 18,
            logo: "https://i.postimg.cc/pLxpfFDY/HEC.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x84Fb6Ad958a73a9e978C2bf00719b84D8b73304A",
            symbol: "STSX",
            name: "Sidra Travel Safari",
            decimals: 18,
            logo: "https://i.postimg.cc/YCqWWPKV/STSX.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x828Df8009adD5279b9133c39955eE95bdCAAE476",
            symbol: "ZSM",
            name: "Zekat Stabil Islamic",
            decimals: 18,
            logo: "https://i.postimg.cc/bwWwwVzM/ZSM.webp",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xfaeCbE5956a02e45Ee663922174F955ae78D0309",
            symbol: "WPX",
            name: "widpnix",
            decimals: 18,
            logo: "https://i.postimg.cc/L8bnZ6VY/WPX.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xe787BfFC078A0231a038Be1Fb199B9c6FD1d511a",
            symbol: "SKMH",
            name: "Sukoon Mind Horizon",
            decimals: 18,
            logo: "https://i.postimg.cc/rm9hpWN8/SKMH.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x4cE5ef02F9aEbb80BB4e327F76DFb95eac1B69A6",
            symbol: "AIR",
            name: "AirLand",
            decimals: 18,
            logo: "https://i.postimg.cc/XNdJ6P27/AIR.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        
        {
            address: "0xF102009Cd862Fc714e01c46591c3DF10D097f7B9",
            symbol: "SIT",
            name: "SIDRA ToGo",
            decimals: 18,
            logo: "https://i.postimg.cc/K8zyhcFg/SIT.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xd0981E59c8B51778A3b7754298614820CF08C17B",
            symbol: "GPC",
            name: "GLN Property Chain",
            decimals: 18,
            logo: "https://i.postimg.cc/rpNsZF9p/GPC.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xcb13385a82565E2090B9275e49C5CBbdB1875aEA",
            symbol: "LNH",
            name: "Luxury nursing home",
            decimals: 18,
            logo: "https://i.postimg.cc/vm2Tw2Cq/LNH.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xf94a744807da1e4F933C3D31e1d93A0A026fD21d",
            symbol: "DBI",
            name: "Digital Banking",
            decimals: 18,
            logo: "https://i.postimg.cc/dtLLMsxy/DBI.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x940692728873F93B5ECEabB373871ddEF5910312",
            symbol: "SGWA",
            name: "Gemworld",
            decimals: 18,
            logo: "https://i.postimg.cc/sXNjJ8Rg/SGWA.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x4Ae77f557c5aAcA450EeC79B929b5Cd06A8b8e6d",
            symbol: "IDM",
            name: "Innovative Digital",
            decimals: 18,
            logo: "https://i.postimg.cc/pr4w9MMp/IDM.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xF74106911432657a24b0D85257d40F24f801cc01",
            symbol: "MBF",
            name: "EBMOF",
            decimals: 18,
            logo: "https://i.postimg.cc/1zRy1Pmy/MBF.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x49c27873E134A62231C8867f7f5d6b9ebfd7AA78",
            symbol: "CSF",
            name: "Centre Salmanoul",
            decimals: 18,
            logo: "https://i.postimg.cc/9X175NXN/CSF.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xb0040F8B957329BFB2615dC081c1666540A153Bd",
            symbol: "DAN",
            name: "D Agribusiness Network",
            decimals: 18,
            logo: "https://i.postimg.cc/CxnB8hG2/DAN.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xF74106911432657a24b0D85257d40F24f801cc01",
            symbol: "SLND",
            name: "SidraLand",
            decimals: 18,
            logo: "https://i.postimg.cc/RZLnTMpN/SLND.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xe077af3aE012cAa3eD975Eb1006b62090FaA2942",
            symbol: "TRL",
            name: "TRL LIRA",
            decimals: 18,
            logo: "https://i.postimg.cc/BQthyz9r/TRL.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x345B20D4fca08376f19145C36c531A1821AF96c4",
            symbol: "VPD",
            name: "Dining Platform Halal",
            decimals: 18,
            logo: "https://i.postimg.cc/RFDtnXsQ/VPD.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xE7C1F17Cc6aC5CEB7f763DcE84310D2c26bDF927",
            symbol: "VLCP",
            name: "VL Community",
            decimals: 18,
            logo: "https://i.postimg.cc/vB3z2rP1/VLCP.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x2b78034DBEA0cE70e662c9aA238db5CAF3CfE28F",
            symbol: "TAP",
            name: "TaskMorph AI Power",
            decimals: 18,
            logo: "https://i.postimg.cc/wMqr7xrj/TAP.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x4ACc2B052665b731182829178eB369797Ee44170",
            symbol: "VPM",
            name: "VPM ecosystem",
            decimals: 18,
            logo: "https://i.postimg.cc/VLyRGkgX/VPM.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xe2f49f86C02E627b2e86809424737b79b2651B8c",
            symbol: "VMB",
            name: "Global Airline Tickets",
            decimals: 18,
            logo: "https://i.postimg.cc/1X8pWLnH/VMB.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xaAADd5D2BB88fBdaa426fFdb95b917B861fe94bB",
            symbol: "AITT",
            name: "Aisha travel tours",
            decimals: 18,
            logo: "https://i.postimg.cc/Bnz5W7pf/AITT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x0DDC0c44251a98747b9e7dc165FDE86257876F79",
            symbol: "SUBV",
            name: "Subverse pay",
            decimals: 18,
            logo: "https://i.postimg.cc/KvJ27wr4/SUBV.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x09F0b54101e08607A9e5E4C956A9b47Ef5fb24DB",
            symbol: "GSML",
            name: "Global Sphere Mall",
            decimals: 18,
            logo: "https://i.postimg.cc/13fghpJW/GSML.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x75791A9C2703C300AF7716c19fbC2d3Aa1C87fA0",
            symbol: "AMHS",
            name: "Affiliate Marketing",
            decimals: 18,
            logo: "https://i.postimg.cc/cHRfnxSL/AMHS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xdc0EF76F3D82D275AaE268781a166C5Ea078C1b7",
            symbol: "ALNS",
            name: "African Logistics Network",
            decimals: 18,
            logo: "https://i.postimg.cc/hjW9vJN9/ALNS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xA80C9a3B7a92F181648209Cb98E1974d05cbe68f",
            symbol: "AILP",
            name: "AI Learning Platform",
            decimals: 18,
            logo: "https://i.postimg.cc/282FGSBC/AILP.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x63Ec72E6A6D6B4f8725c76BD279Bee162663b75B",
            symbol: "SDFL",
            name: "SidraFly",
            decimals: 18,
            logo: "https://i.postimg.cc/NfP6HGVY/SDFL.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x05322f2356e8FfdC28c4a5e69d4FEebEbbB33649",
            symbol: "ATES",
            name: "African Token Economy",
            decimals: 18,
            logo: "https://i.postimg.cc/G3jk3mKS/ATES.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xA9272A802125C2b800e76F3232Ddca8fa8E81FaD",
            symbol: "DQLP",
            name: "DQLP impact Token",
            decimals: 18,
            logo: "https://i.postimg.cc/FR6X04gj/DQLP.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xFd88245B2294F833BD83245d4982c64f4B9D121D",
            symbol: "SMRX",
            name: "Sidra Mineral",
            decimals: 18,
            logo: "https://i.postimg.cc/28pbRqPb/SMRX.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x068E5B1C385ea2647008F1694a35AAb5DDe642F2",
            symbol: "TKWF",
            name: "Token Workforce",
            decimals: 18,
            logo: "https://i.postimg.cc/0yTH703Q/TKWF.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x641a328505134b16A2B385670a0062E911871Df5",
            symbol: "SFAR",
            name: "SAFAR INTERNATIONAL",
            decimals: 18,
            logo: "https://i.postimg.cc/Znn9bpJK/SFAR.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x71bF57a174156ebBc9c935A8490c1C4C1DBe6F00",
            symbol: "EZY",
            name: "ezyYo",
            decimals: 18,
            logo: "https://i.postimg.cc/SxGsCn2h/EZY.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x908dA7121a392CB929C3578bed9A1E5a6aD15939",
            symbol: "FLT",
            name: "Night",
            decimals: 18,
            logo: "https://i.postimg.cc/XY2WndBS/FLT.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x04E0A7503c64eF7a143B92B60B471BAEdC81CAb9",
            symbol: "HAQ",
            name: "Noor Al Haq",
            decimals: 18,
            logo: "https://i.postimg.cc/GmWmW6Bt/HAQ.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x719A2D9a0DfAF65D15EF48C730C5F64c75d439ef",
            symbol: "GTAP",
            name: "Global Trade",
            decimals: 18,
            logo: "https://i.postimg.cc/9Mt0t1QY/GTAP.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xeb96Cad0829C5c476f47eFf8de622d1984F0451E",
            symbol: "RIDEX",
            name: "FalconRide X",
            decimals: 18,
            logo: "https://i.postimg.cc/C574tjmd/RIDEX.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x0d3eC7134AC8708A891773B35329555C24a3bAd6",
            symbol: "DBN",
            name: "DigiBridge Network",
            decimals: 18,
            logo: "https://i.postimg.cc/KzG80xTy/DBN.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xb8d7fb85c4BF32f418715Dcb9eBF88107eE73CB7",
            symbol: "IFC",
            name: "Islamic Finance Center",
            decimals: 18,
            logo: "https://i.postimg.cc/9fbsd7jF/IFC.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xe9d82898c3cc398209EebA10E806E94c480d22BA",
            symbol: "AFRA",
            name: "afrah international",
            decimals: 18,
            logo: "https://i.postimg.cc/zBKFFwn1/AFRA.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xf4A4f13821bA28Cba5Bc30a3965582a5339244ee",
            symbol: "BZST",
            name: "Biztrackstar",
            decimals: 18,
            logo: "https://i.postimg.cc/kGMRRWss/BZST.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x53167fF5810ff1886FC554E672994C232126383E",
            symbol: "XEN",
            name: "Xentra DSC",
            decimals: 18,
            logo: "https://i.postimg.cc/13sKS7L4/XEN.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x88a53e067A6D2be71248d7b660Ae72CC47F82d88",
            symbol: "NGEC",
            name: "NEWGEN GLOBAL MARKETIN",
            decimals: 18,
            logo: "https://i.postimg.cc/2yWD7SGf/NGEC.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xC716D2D396298D061F4cbd78dc00590A2638e825",
            symbol: "DGPT",
            name: "Decentralized Global Pay",
            decimals: 18,
            logo: "https://i.postimg.cc/ZKmcbJRf/DGPT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xd493afBe6d17f5b6b99567c858cb8A2D16b0898a",
            symbol: "SQS",
            name: "Sidra Qurban Service",
            decimals: 18,
            logo: "https://i.postimg.cc/T1nPY9Zf/SQS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x5a85c2009711fFAC7387d718eD4634c63144b7C2",
            symbol: "BCS",
            name: "Base Cloud Services",
            decimals: 18,
            logo: "https://i.postimg.cc/g21htXzQ/BCS.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xFA562367f407791FfDeFc3c3a3370e28f5D4034d",
            symbol: "VPE",
            name: "Digital Asset Evaluation",
            decimals: 18,
            logo: "https://i.postimg.cc/7LB9m1tP/VPE.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x932847aC4f217be96E65A1E6B8c720E0478633bA",
            symbol: "GCT",
            name: "Green Construction",
            decimals: 18,
            logo: "https://i.postimg.cc/yxXqtZCm/GCT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xa1532A42406947949c91c6f796d43147856fb0Fc",
            symbol: "PCH",
            name: "Peace City Houses",
            decimals: 18,
            logo: "https://i.postimg.cc/PrzGXcFM/PCH.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x35CFA566301D239823e13A922116e55aEDb37D2D",
            symbol: "SSMI",
            name: "Sidra SkillChain Mission",
            decimals: 18,
            logo: "https://i.postimg.cc/mgpT4JtX/SSMI.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x9393e3Cff4c010091BbF4De48F64417F0812BDbd",
            symbol: "HGM",
            name: "Hardware Global Trade",
            decimals: 18,
            logo: "https://i.postimg.cc/CMcLhRZ3/HGM.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x1Dbb8336663198BFc18346Cfe8172Da722918284",
            symbol: "ACV",
            name: "Afriv",
            decimals: 18,
            logo: "https://i.postimg.cc/YS43hB0q/ACV.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xC0eFf0278BEF0931a03bC020bA3A51057C96b61C",
            symbol: "HLMR",
            name: "Halmart",
            decimals: 18,
            logo: "https://i.postimg.cc/L8Lp15XS/HLMR.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x4Ed722Fbc1DE078d3bd27588fc92f0cf7113BD63",
            symbol: "DIIGE",
            name: "Digital Islamic Gold E",
            decimals: 18,
            logo: "https://i.postimg.cc/pryXtCkB/DIIGE.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x8F2E99691855a5663beb39dEB9075f28b3dcc51b",
            symbol: "DMCS",
            name: "Digital Marketing Cha",
            decimals: 18,
            logo: "https://i.postimg.cc/HL2pcRNH/DMCS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xEEd87C64D1650A824F8589adcB76a13A692E2EA8",
            symbol: "SGHC",
            name: "Sidra Global Healthcare",
            decimals: 18,
            logo: "https://i.postimg.cc/431npBdp/SGHC.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x482BE7b5c3C9Aa16B4e9967eD2c08bF1097Ae370",
            symbol: "SAHBA",
            name: "Shababulkhair Halal",
            decimals: 18,
            logo: "https://i.postimg.cc/9FxpYY42/SAHBA.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xb6f440A059d24cA305BcE6F25115d09E9dbeA653",
            symbol: "ECSDA",
            name: "ECOSIDRA",
            decimals: 18,
            logo: "https://i.postimg.cc/9Fp1kBsf/ECSDA.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xbE7360FE473E65a4AFee06c776440Ec2E807182f",
            symbol: "BINV",
            name: "BI Nouvelle Vision",
            decimals: 18,
            logo: "https://i.postimg.cc/rmkrcBtB/BINV.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xB4aC5dd62F700E271bffb52aeae1dba40135427f",
            symbol: "JSFT",
            name: "Jakar Sharhi",
            decimals: 18,
            logo: "https://i.postimg.cc/SN8SWD1J/JSFT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x430a8eeff93380FC1F1239d5f7f5D82c79f52858",
            symbol: "QSM",
            name: "Qatar Sidra Mall",
            decimals: 18,
            logo: "https://i.postimg.cc/CMkX7X0N/QSM.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xFAa37C365fA4d345B5115edE02F1bf8A9e721B48",
            symbol: "AGFU",
            name: "agrifusion",
            decimals: 18,
            logo: "https://i.postimg.cc/jq6hWXx6/AGFU.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xFaDd71e410A550E62fFb72d21ead0EB6f00091EF",
            symbol: "IPT",
            name: "InvestingPro Token",
            decimals: 18,
            logo: "https://i.postimg.cc/sX088CxV/IPT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x9694d371F566fCF6527c0F62e4f80553783ac7D7",
            symbol: "ONETK",
            name: "ONE",
            decimals: 18,
            logo: "https://i.postimg.cc/bvFfXtVT/ONETK.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x9d4Df8F0d3C294d8168D97455E947706fFdF8991",
            symbol: "SDX",
            name: "sidrax",
            decimals: 18,
            logo: "https://i.postimg.cc/jjYJHD4B/SDX.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xD4F2DF7DcF040F19b3378aFb9Ab3E0A579288E4f",
            symbol: "IX",
            name: "Invest X Digital Platfor",
            decimals: 18,
            logo: "https://i.postimg.cc/8k7PC1hv/IX.png",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xc1e3D68f2C214617c102313C9D23864e3eA1618f",
            symbol: "SDO",
            name: "Success of the Orphans",
            decimals: 18,
            logo: "https://i.postimg.cc/nV37ycn1/SDO.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xB74E6f176E25EBd3f7e948be85c47F52CcAf472F",
            symbol: "SSET",
            name: "Sidra Secure",
            decimals: 18,
            logo: "https://i.postimg.cc/3xtxRWbj/SSET.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x2d74B8846Ffe9442B158A6767199a47c0e655038",
            symbol: "REGS",
            name: "REGs Global",
            decimals: 18,
            logo: "https://i.postimg.cc/HWwvXM0K/REGS.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xab839c76819a76cF2B5CaEF9E7B475F4b2898069",
            symbol: "GDBN",
            name: "Global DigiBridge Netw",
            decimals: 18,
            logo: "https://i.postimg.cc/TwWqRz00/GDBN.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x99c03AF034e5b471ADb0536be65632B12492f991",
            symbol: "GACP",
            name: "GLN agriculture chain",
            decimals: 18,
            logo: "https://i.postimg.cc/LXPFkWCS/GACP.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0xf7a974534D87DA63E205F087Fb9b817c0322abB3",
            symbol: "FEX",
            name: "FasoCoin Exchange",
            decimals: 18,
            logo: "https://i.postimg.cc/gJLmSjJk/FEX.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x00313151A7e74CE5108ad12c1B444ed7b458947c",
            symbol: "SDIP",
            name: "Sidra Insurance Platfo",
            decimals: 18,
            logo: "https://i.postimg.cc/76V7Yq7Q/SDIP.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x0B148aaE364249be7dB935F33B7fe25A299228a6",
            symbol: "EMI",
            name: "Estate Market Invest",
            decimals: 18,
            logo: "https://i.postimg.cc/Vs3d8QQD/EMI.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "",
            symbol: "",
            name: "",
            decimals: 18,
            logo: "",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "",
            symbol: "",
            name: "",
            decimals: 18,
            logo: "",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x4197589f68F83c8283901bF8d4980db8d6bAe2d8",
            symbol: "FARMT",
            name: "Farm Technology Tok",
            decimals: 18,
            logo: "https://i.postimg.cc/t4Dq78w9/FARMT.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "0x62BB34f84330075F0747623390F2c69A1B99749c",
            symbol: "TAMBN",
            name: "TRUE ISLAM",
            decimals: 18,
            logo: "https://i.postimg.cc/mrFWsDxg/TAMBN.jpg",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        },
        {
            address: "",
            symbol: "",
            name: "",
            decimals: 18,
            logo: "",
            isCustom: false,
            verified: true,
            isStablecoin: true,
            category: "Utility"
        }
    ],
    97454: [ // SidraChain Testnet
        {
            address: "0x0000000000000000000000000000000000000000", // Placeholder
            symbol: "TEST",
            name: "Test Token",
            decimals: 18,
            logo: "https://via.placeholder.com/32/cccccc/000000?text=TEST",
            isCustom: false,
            verified: true,
            isStablecoin: false,
            category: "Test"
        }
    ]
};

// ERC-20 Standard ABI for token interactions
const ERC20_ABI = [
    {
        "constant": true,
        "inputs": [{"name": "_owner", "type": "address"}],
        "name": "balanceOf",
        "outputs": [{"name": "balance", "type": "uint256"}],
        "type": "function"
    },
    {
        "constant": false,
        "inputs": [
            {"name": "_to", "type": "address"},
            {"name": "_value", "type": "uint256"}
        ],
        "name": "transfer",
        "outputs": [{"name": "success", "type": "bool"}],
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [],
        "name": "decimals",
        "outputs": [{"name": "", "type": "uint8"}],
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [],
        "name": "symbol",
        "outputs": [{"name": "", "type": "string"}],
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [],
        "name": "name",
        "outputs": [{"name": "", "type": "string"}],
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [],
        "name": "totalSupply",
        "outputs": [{"name": "", "type": "uint256"}],
        "type": "function"
    }
];

// Initialize TOKEN_STORE from localStorage or use defaults
function initializeTokenStore() {
    try {
        const stored = localStorage.getItem('sidrafort_custom_tokens');
        if (stored) {
            const parsed = JSON.parse(stored);
            // Merge with defaults to ensure all networks exist
            const merged = { ...DEFAULT_TOKENS };
            
            for (const chainId in parsed) {
                if (parsed[chainId]) {
                    // Filter out default tokens from stored data
                    const defaultTokens = DEFAULT_TOKENS[chainId] || [];
                    const storedTokens = parsed[chainId];
                    
                    // Get custom tokens from stored data
                    const customTokens = storedTokens.filter(storedToken => {
                        return !defaultTokens.some(defaultToken => 
                            defaultToken.address.toLowerCase() === storedToken.address.toLowerCase()
                        );
                    });
                    
                    merged[chainId] = [...defaultTokens, ...customTokens];
                }
            }
            return merged;
        }
    } catch (error) {
        console.error('Error loading token store:', error);
    }
    return DEFAULT_TOKENS;
}

const TOKEN_STORE = initializeTokenStore();

// Save to localStorage
function saveTokenStore() {
    try {
        localStorage.setItem('sidrafort_custom_tokens', JSON.stringify(TOKEN_STORE));
    } catch (error) {
        console.error('Error saving token store:', error);
    }
}

function createLogoURL(text) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(text.substring(0, 2))}&background=cccccc&color=fff&size=128`;
}

function validateTokenAddress(address) {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
}

function getTokenLogo(symbol, address) {
    // Search in all networks
    for (const chainId in TOKEN_STORE) {
        const token = TOKEN_STORE[chainId].find(t => 
            t.address.toLowerCase() === address?.toLowerCase() || 
            t.symbol === symbol
        );
        if (token && token.logo) {
            return token.logo;
        }
    }
    
    // Fallback for FREEt
    if (symbol === "FREEt") {
        return "https://i.imgur.com/Lv6ZxuH.png";
    }
    
    // Fallback for SDA
    if (symbol === "SDA") {
        return "https://via.placeholder.com/32/2E86AB/ffffff?text=SDA";
    }
    
    // Fallback to generated logo
    return createLogoURL(symbol || "TK");
}

function getNetworkTokens(chainId) {
    if (!TOKEN_STORE[chainId]) {
        // If network doesn't exist, create empty array
        TOKEN_STORE[chainId] = [];
        saveTokenStore();
    }
    return TOKEN_STORE[chainId] || [];
}

function addCustomToken(chainId, token) {
    // Validate chainId
    if (!chainId || isNaN(chainId)) {
        throw new Error("Invalid chain ID");
    }
    
    // Validate token address
    if (!validateTokenAddress(token.address)) {
        throw new Error("Invalid token address format");
    }
    
    // Validate required fields
    if (!token.symbol || !token.name || token.decimals === undefined) {
        throw new Error("Token symbol, name, and decimals are required");
    }
    
    // Initialize array for chain if not exists
    if (!TOKEN_STORE[chainId]) {
        TOKEN_STORE[chainId] = [];
    }
    
    // Check if token already exists (by address)
    const exists = TOKEN_STORE[chainId].some(
        t => t.address.toLowerCase() === token.address.toLowerCase()
    );
    
    if (exists) {
        throw new Error("Token with this address already exists");
    }
    
    // Create new token object
    const newToken = {
        address: token.address,
        symbol: token.symbol.toUpperCase(),
        name: token.name,
        decimals: parseInt(token.decimals),
        logo: token.logo || getTokenLogo(token.symbol, token.address),
        isCustom: true,
        verified: false,
        addedAt: Date.now(),
        isStablecoin: token.isStablecoin || false,
        category: token.category || "Custom"
    };
    
    // Add to store
    TOKEN_STORE[chainId].push(newToken);
    saveTokenStore();
    
    return newToken;
}

function removeCustomToken(chainId, address) {
    if (!TOKEN_STORE[chainId]) return false;
    
    const initialLength = TOKEN_STORE[chainId].length;
    
    // Only remove custom tokens, keep default ones
    TOKEN_STORE[chainId] = TOKEN_STORE[chainId].filter(t => 
        !(t.address.toLowerCase() === address.toLowerCase() && t.isCustom)
    );
    
    if (TOKEN_STORE[chainId].length < initialLength) {
        saveTokenStore();
        return true;
    }
    return false;
}

function clearCustomTokens(chainId) {
    if (!TOKEN_STORE[chainId]) return;
    
    // Keep only non-custom tokens (default tokens)
    TOKEN_STORE[chainId] = TOKEN_STORE[chainId].filter(t => !t.isCustom);
    saveTokenStore();
}

function getTokenByAddress(chainId, address) {
    if (!TOKEN_STORE[chainId]) return null;
    return TOKEN_STORE[chainId].find(
        t => t.address.toLowerCase() === address.toLowerCase()
    );
}

function searchTokens(chainId, query) {
    if (!TOKEN_STORE[chainId]) return [];
    
    const searchTerm = query.toLowerCase();
    return TOKEN_STORE[chainId].filter(token =>
        token.symbol.toLowerCase().includes(searchTerm) ||
        token.name.toLowerCase().includes(searchTerm) ||
        token.address.toLowerCase().includes(searchTerm)
    );
}

function exportTokens(chainId) {
    const tokens = getNetworkTokens(chainId);
    return JSON.stringify({
        version: "1.0",
        chainId: chainId,
        timestamp: new Date().toISOString(),
        tokens: tokens
    }, null, 2);
}

function importTokens(chainId, jsonString) {
    try {
        const data = JSON.parse(jsonString);
        
        if (data.version !== "1.0") {
            throw new Error("Unsupported version");
        }
        
        if (data.chainId && parseInt(data.chainId) !== parseInt(chainId)) {
            if (!confirm(`You're importing tokens for chain ${data.chainId} into chain ${chainId}. Continue?`)) {
                return 0;
            }
        }
        
        let importedCount = 0;
        data.tokens.forEach(token => {
            try {
                // Only add if not a default token
                const isDefault = DEFAULT_TOKENS[chainId]?.some(t => 
                    t.address.toLowerCase() === token.address.toLowerCase()
                );
                
                if (!isDefault) {
                    addCustomToken(chainId, token);
                    importedCount++;
                }
            } catch (error) {
                console.warn(`Failed to import token ${token.symbol}:`, error.message);
            }
        });
        
        return importedCount;
    } catch (error) {
        console.error('Error importing tokens:', error);
        throw new Error(`Failed to import tokens: ${error.message}`);
    }
}

// Token Price Feeds (placeholder - in production, use actual price feed APIs)
const TOKEN_PRICE_FEEDS = {
    "SDS" :0.01,
    "ARMS" :0.01,
    "FREEt": 0.01,
    "SDA": 1.00,
    "USDT": 1.00,
    "USDC": 1.00,
    "DAI": 1.00,
    "BUSD": 1.00
};

function getTokenPrice(symbol) {
    return TOKEN_PRICE_FEEDS[symbol] || 0;
}

// Network Configuration
const SIDRA_NETWORKS = {
    97453: {
        name: "SidraChain Mainnet",
        rpcUrl: "https://node.sidrachain.com",
        explorer: "https://explorer.sidrachain.com",
        nativeCurrency: {
            symbol: "SDA",
            name: "Sidra Digital Asset",
            decimals: 18
        }
    },
    97454: {
        name: "SidraChain Testnet",
        rpcUrl: "https://testnet.sidrachain.com",
        explorer: "https://testnet-explorer.sidrachain.com",
        nativeCurrency: {
            symbol: "tSDA",
            name: "Test Sidra Digital Asset",
            decimals: 18
        }
    }
};

function getNetworkInfo(chainId) {
    return SIDRA_NETWORKS[chainId] || SIDRA_NETWORKS[97453];
}

// Expose to window
window.TokenConfig = {
    // Token management
    getNetworkTokens,
    addCustomToken,
    removeCustomToken,
    clearCustomTokens,
    validateTokenAddress,
    getTokenLogo,
    getTokenByAddress,
    searchTokens,
    exportTokens,
    importTokens,
    
    // Token data
    getTokenPrice,
    
    // Network functions
    getNetworkInfo,
    
    // Constants
    ERC20_ABI,
    DEFAULT_TOKENS,
    SIDRA_NETWORKS,
    
    // Network IDs
    NETWORKS: {
        SIDRA_MAINNET: 97453,
        SIDRA_TESTNET: 97454
    },
    
    // Network names
    getNetworkName: function(chainId) {
        const names = {
            97453: "SidraChain Mainnet",
            97454: "SidraChain Testnet"
        };
        return names[chainId] || `Chain ${chainId}`;
    },
    
    // Check if token is verified
    isTokenVerified: function(address) {
        // Check all networks for this token
        for (const chainId in TOKEN_STORE) {
            const token = TOKEN_STORE[chainId].find(
                t => t.address.toLowerCase() === address.toLowerCase()
            );
            if (token) {
                return token.verified || false;
            }
        }
        return false;
    }
};

console.log("TokenConfig loaded successfully. Networks:", Object.keys(TOKEN_STORE));