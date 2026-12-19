// Hero illustration: Aurora water-tanker drilling rig boring through soil layers to groundwater,
// with the Hyderabad skyline – Charminar and the Tank Bund Buddha statue – behind.
export default function RigArt() {
  return (
    <svg viewBox="0 0 880 590" role="img" aria-label="Aurora drilling truck boring through top soil, murrum and hard rock to groundwater, with Charminar and the Tank Bund Buddha statue of Hyderabad behind">
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d7e8fb" stopOpacity=".8" /><stop offset=".75" stopColor="#d7e8fb" stopOpacity=".8" /><stop offset="1" stopColor="#d7e8fb" stopOpacity="0" /></linearGradient>
        <linearGradient id="sk2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c3dcf8" stopOpacity=".8" /><stop offset=".7" stopColor="#c3dcf8" stopOpacity=".8" /><stop offset="1" stopColor="#c3dcf8" stopOpacity="0" /></linearGradient>
        <clipPath id="gc"><rect x="14" y="300" width="786" height="282" rx="18" /></clipPath>
        <linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38a2f6" /><stop offset="1" stopColor="#1463d6" /></linearGradient>
        <linearGradient id="tk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6fd8" /><stop offset=".55" stopColor="#1a4fb8" /><stop offset="1" stopColor="#133f96" /></linearGradient>
        <linearGradient id="cm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86df" /><stop offset="1" stopColor="#2a6cc9" /></linearGradient>
        <linearGradient id="pipe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9c4d1" /><stop offset=".45" stopColor="#ffffff" /><stop offset="1" stopColor="#9aa8b8" /></linearGradient>
      </defs>

      {/* sky swooshes */}
      <path d="M180 300C360 140 600 50 880 20V300z" fill="url(#sk)" />
      <path d="M560 300C680 210 780 130 880 90V300z" fill="url(#sk2)" />

      {/* clouds */}
      <g fill="#fff">
        <ellipse cx="110" cy="150" rx="70" ry="14" /><ellipse cx="130" cy="138" rx="34" ry="16" /><ellipse cx="95" cy="142" rx="22" ry="11" />
        <ellipse cx="620" cy="104" rx="62" ry="12" /><ellipse cx="640" cy="92" rx="30" ry="15" /><ellipse cx="604" cy="96" rx="20" ry="10" />
      </g>

      {/* city skyline */}
      <g fill="#a9c9ef">
        <rect x="548" y="246" width="26" height="54" /><rect x="578" y="222" width="30" height="78" /><rect x="612" y="238" width="22" height="62" />
        <rect x="806" y="222" width="28" height="78" /><rect x="838" y="246" width="30" height="54" />
      </g>
      <g fill="#c9ddf6"><rect x="584" y="230" width="4" height="6" /><rect x="594" y="230" width="4" height="6" /><rect x="584" y="244" width="4" height="6" /><rect x="594" y="244" width="4" height="6" /><rect x="814" y="232" width="4" height="6" /><rect x="824" y="232" width="4" height="6" /></g>

      {/* Tank Bund – Buddha statue on its rock in Hussain Sagar */}
      <g fill="#5d97e3">
        <path d="M640 300l6-16h40l6 16z" />
        <rect x="652" y="272" width="28" height="13" rx="2" />
        <path d="M656 272l3-46q7-10 14 0l3 46z" />
        <path d="M659 232q-6 10-3 30l4 0q-1-16 3-26z" />
        <circle cx="666" cy="218" r="8" />
        <circle cx="666" cy="208" r="3.5" />
      </g>

      {/* Charminar */}
      <g fill="url(#cm)">
        {/* back minarets */}
        <rect x="716" y="150" width="10" height="150" opacity=".55" /><rect x="770" y="150" width="10" height="150" opacity=".55" />
        {/* main body */}
        <rect x="712" y="196" width="72" height="104" />
        <rect x="706" y="190" width="84" height="8" />
        <rect x="709" y="214" width="78" height="5" />
        {/* front minarets */}
        <rect x="698" y="128" width="15" height="172" /><rect x="783" y="128" width="15" height="172" />
        <rect x="694" y="160" width="23" height="5" /><rect x="779" y="160" width="23" height="5" />
        <rect x="694" y="190" width="23" height="5" /><rect x="779" y="190" width="23" height="5" />
        <rect x="694" y="214" width="23" height="5" /><rect x="779" y="214" width="23" height="5" />
        <rect x="696" y="130" width="19" height="4" /><rect x="781" y="130" width="19" height="4" />
        {/* onion domes */}
        <path d="M697 130q0-14 8.5-20q8.5 6 8.5 20z" /><path d="M782 130q0-14 8.5-20q8.5 6 8.5 20z" />
        <rect x="704.5" y="98" width="2" height="12" /><rect x="789.5" y="98" width="2" height="12" />
        <circle cx="705.5" cy="98" r="2.5" /><circle cx="790.5" cy="98" r="2.5" />
        {/* top gallery */}
        <rect x="716" y="178" width="64" height="12" />
      </g>
      {/* arches */}
      <path d="M728 300v-46a20 20 0 0 1 40 0v46z" fill="#e4effc" />
      <g fill="#e4effc">
        <path d="M720 190v-6a3 3 0 0 1 6 0v6z" /><path d="M732 190v-6a3 3 0 0 1 6 0v6z" /><path d="M744 190v-6a3 3 0 0 1 6 0v6z" />
        <path d="M756 190v-6a3 3 0 0 1 6 0v6z" /><path d="M768 190v-6a3 3 0 0 1 6 0v6z" />
        <path d="M716 210v-8a3 3 0 0 1 6 0v8z" /><path d="M774 210v-8a3 3 0 0 1 6 0v8z" />
        <path d="M717 244v-14a5 5 0 0 1 10 0v14z" /><path d="M769 244v-14a5 5 0 0 1 10 0v14z" />
      </g>

      {/* ground card with layers */}
      <rect x="22" y="314" width="770" height="276" rx="18" fill="#0a2a5e" opacity=".12" />
      <g clipPath="url(#gc)">
        <rect x="14" y="300" width="786" height="70" fill="#d39b5d" />
        <path d="M14 304q120-6 240 0t260 2t286-4" stroke="#ecc58f" strokeWidth="6" fill="none" />
        <path d="M14 362q130 8 260-2t270 4t256-2V430H14z" fill="#b2713a" />
        <path d="M14 424q140-8 280 4t260-6t246 4V500H14z" fill="#50535a" />
        <path d="M14 490q50-10 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V590H14z" fill="url(#gw)" />
        <path d="M14 490q50-10 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0" stroke="#e6f4ff" strokeWidth="4" fill="none" />
        <path d="M14 520q60-6 120 0t120 0" stroke="#7cc4fa" strokeWidth="2" fill="none" opacity=".7" />
        <path d="M420 540q60-6 120 0t120 0" stroke="#7cc4fa" strokeWidth="2" fill="none" opacity=".7" />
        <ellipse cx="271" cy="317" rx="2.8" ry="2.1" fill="#b97c40" />
        <ellipse cx="656" cy="315" rx="2.7" ry="2.0" fill="#c48a4c" />
        <ellipse cx="186" cy="315" rx="2.3" ry="1.8" fill="#b97c40" />
        <ellipse cx="90" cy="329" rx="3.2" ry="2.4" fill="#b97c40" />
        <ellipse cx="754" cy="338" rx="2.7" ry="2.0" fill="#b97c40" />
        <ellipse cx="467" cy="328" rx="3.5" ry="2.6" fill="#b97c40" />
        <ellipse cx="451" cy="317" rx="2.3" ry="1.8" fill="#c48a4c" />
        <ellipse cx="111" cy="324" rx="3.1" ry="2.3" fill="#b97c40" />
        <ellipse cx="100" cy="336" rx="1.9" ry="1.4" fill="#b97c40" />
        <ellipse cx="445" cy="314" rx="1.6" ry="1.2" fill="#b97c40" />
        <ellipse cx="405" cy="334" rx="3.1" ry="2.3" fill="#e2b073" />
        <ellipse cx="474" cy="330" rx="2.1" ry="1.6" fill="#b97c40" />
        <ellipse cx="562" cy="321" rx="2.6" ry="2.0" fill="#c48a4c" />
        <ellipse cx="404" cy="326" rx="2.4" ry="1.8" fill="#c48a4c" />
        <ellipse cx="780" cy="316" rx="2.3" ry="1.8" fill="#e2b073" />
        <ellipse cx="138" cy="332" rx="1.6" ry="1.2" fill="#c48a4c" />
        <ellipse cx="80" cy="335" rx="3.1" ry="2.3" fill="#e2b073" />
        <ellipse cx="405" cy="345" rx="1.6" ry="1.2" fill="#b97c40" />
        <ellipse cx="752" cy="331" rx="2.8" ry="2.1" fill="#b97c40" />
        <ellipse cx="587" cy="324" rx="2.7" ry="2.0" fill="#c48a4c" />
        <ellipse cx="657" cy="323" rx="2.3" ry="1.7" fill="#c48a4c" />
        <ellipse cx="749" cy="326" rx="2.7" ry="2.0" fill="#e2b073" />
        <ellipse cx="66" cy="344" rx="1.8" ry="1.3" fill="#b97c40" />
        <ellipse cx="731" cy="332" rx="1.8" ry="1.4" fill="#e2b073" />
        <ellipse cx="446" cy="349" rx="3.1" ry="2.4" fill="#c48a4c" />
        <ellipse cx="236" cy="329" rx="2.2" ry="1.7" fill="#e2b073" />
        <ellipse cx="762" cy="317" rx="1.9" ry="1.4" fill="#b97c40" />
        <ellipse cx="530" cy="312" rx="3.2" ry="2.4" fill="#b97c40" />
        <ellipse cx="224" cy="311" rx="2.3" ry="1.8" fill="#e2b073" />
        <ellipse cx="493" cy="325" rx="1.8" ry="1.3" fill="#c48a4c" />
        <ellipse cx="756" cy="339" rx="3.0" ry="2.2" fill="#e2b073" />
        <ellipse cx="717" cy="345" rx="3.2" ry="2.4" fill="#c48a4c" />
        <ellipse cx="100" cy="338" rx="1.6" ry="1.2" fill="#b97c40" />
        <ellipse cx="783" cy="330" rx="1.7" ry="1.3" fill="#c48a4c" />
        <ellipse cx="61" cy="368" rx="2.5" ry="1.8" fill="#8f5527" />
        <ellipse cx="755" cy="396" rx="2.2" ry="1.7" fill="#8f5527" />
        <ellipse cx="496" cy="375" rx="2.8" ry="2.1" fill="#c98848" />
        <ellipse cx="487" cy="390" rx="2.3" ry="1.8" fill="#c98848" />
        <ellipse cx="790" cy="389" rx="3.5" ry="2.6" fill="#8f5527" />
        <ellipse cx="132" cy="402" rx="4.2" ry="3.2" fill="#c98848" />
        <ellipse cx="662" cy="375" rx="2.1" ry="1.6" fill="#9b6030" />
        <ellipse cx="555" cy="410" rx="4.3" ry="3.2" fill="#c98848" />
        <ellipse cx="778" cy="408" rx="4.1" ry="3.1" fill="#c98848" />
        <ellipse cx="422" cy="410" rx="3.1" ry="2.3" fill="#8f5527" />
        <ellipse cx="433" cy="404" rx="3.0" ry="2.2" fill="#8f5527" />
        <ellipse cx="495" cy="404" rx="4.3" ry="3.2" fill="#8f5527" />
        <ellipse cx="645" cy="406" rx="4.2" ry="3.2" fill="#8f5527" />
        <ellipse cx="175" cy="391" rx="4.2" ry="3.1" fill="#8f5527" />
        <ellipse cx="632" cy="390" rx="2.6" ry="1.9" fill="#9b6030" />
        <ellipse cx="761" cy="389" rx="4.8" ry="3.6" fill="#c98848" />
        <ellipse cx="760" cy="385" rx="2.7" ry="2.0" fill="#8f5527" />
        <ellipse cx="384" cy="384" rx="3.4" ry="2.6" fill="#9b6030" />
        <ellipse cx="671" cy="390" rx="4.0" ry="3.0" fill="#9b6030" />
        <ellipse cx="86" cy="398" rx="4.7" ry="3.5" fill="#9b6030" />
        <ellipse cx="601" cy="390" rx="2.5" ry="1.9" fill="#9b6030" />
        <ellipse cx="278" cy="405" rx="4.9" ry="3.7" fill="#c98848" />
        <ellipse cx="379" cy="402" rx="2.3" ry="1.7" fill="#8f5527" />
        <ellipse cx="152" cy="374" rx="2.5" ry="1.8" fill="#c98848" />
        <ellipse cx="645" cy="375" rx="4.5" ry="3.4" fill="#c98848" />
        <ellipse cx="529" cy="384" rx="3.6" ry="2.7" fill="#8f5527" />
        <ellipse cx="37" cy="405" rx="4.2" ry="3.1" fill="#8f5527" />
        <ellipse cx="428" cy="411" rx="3.3" ry="2.5" fill="#8f5527" />
        <ellipse cx="660" cy="378" rx="2.8" ry="2.1" fill="#c98848" />
        <ellipse cx="408" cy="403" rx="3.0" ry="2.2" fill="#9b6030" />
        <ellipse cx="345" cy="374" rx="4.7" ry="3.5" fill="#c98848" />
        <ellipse cx="716" cy="398" rx="4.4" ry="3.3" fill="#9b6030" />
        <ellipse cx="346" cy="410" rx="3.5" ry="2.6" fill="#9b6030" />
        <ellipse cx="138" cy="391" rx="4.6" ry="3.5" fill="#8f5527" />
        <ellipse cx="492" cy="404" rx="2.4" ry="1.8" fill="#8f5527" />
        <ellipse cx="387" cy="401" rx="3.7" ry="2.8" fill="#c98848" />
        <ellipse cx="549" cy="392" rx="3.4" ry="2.6" fill="#8f5527" />
        <ellipse cx="705" cy="371" rx="2.6" ry="1.9" fill="#8f5527" />
        <ellipse cx="619" cy="391" rx="3.7" ry="2.8" fill="#8f5527" />
        <ellipse cx="364" cy="396" rx="3.5" ry="2.6" fill="#9b6030" />
        <ellipse cx="175" cy="381" rx="3.5" ry="2.6" fill="#c98848" />
        <ellipse cx="414" cy="379" rx="3.6" ry="2.7" fill="#c98848" />
        <ellipse cx="735" cy="409" rx="2.6" ry="2.0" fill="#c98848" />
        <ellipse cx="126" cy="374" rx="3.3" ry="2.5" fill="#8f5527" />
        <ellipse cx="540" cy="451" rx="4.1" ry="3.0" fill="#2f3135" />
        <ellipse cx="628" cy="473" rx="3.8" ry="2.8" fill="#2f3135" />
        <ellipse cx="131" cy="472" rx="7.8" ry="5.9" fill="#6b6e75" />
        <ellipse cx="599" cy="435" rx="7.4" ry="5.6" fill="#6b6e75" />
        <ellipse cx="787" cy="470" rx="3.8" ry="2.9" fill="#7a7d84" />
        <ellipse cx="790" cy="449" rx="5.1" ry="3.8" fill="#2f3135" />
        <ellipse cx="267" cy="465" rx="3.1" ry="2.3" fill="#7a7d84" />
        <ellipse cx="361" cy="431" rx="4.7" ry="3.5" fill="#2f3135" />
        <ellipse cx="417" cy="433" rx="7.9" ry="5.9" fill="#6b6e75" />
        <ellipse cx="773" cy="435" rx="4.3" ry="3.2" fill="#3a3c41" />
        <ellipse cx="722" cy="439" rx="6.8" ry="5.1" fill="#7a7d84" />
        <ellipse cx="678" cy="462" rx="7.7" ry="5.8" fill="#7a7d84" />
        <ellipse cx="136" cy="474" rx="5.9" ry="4.4" fill="#2f3135" />
        <ellipse cx="89" cy="433" rx="6.4" ry="4.8" fill="#7a7d84" />
        <ellipse cx="714" cy="443" rx="3.1" ry="2.3" fill="#3a3c41" />
        <ellipse cx="641" cy="434" rx="7.3" ry="5.5" fill="#3a3c41" />
        <ellipse cx="225" cy="436" rx="3.1" ry="2.3" fill="#7a7d84" />
        <ellipse cx="738" cy="443" rx="3.6" ry="2.7" fill="#6b6e75" />
        <ellipse cx="747" cy="477" rx="4.3" ry="3.2" fill="#6b6e75" />
        <ellipse cx="176" cy="445" rx="4.5" ry="3.4" fill="#6b6e75" />
        <ellipse cx="245" cy="454" rx="3.9" ry="2.9" fill="#2f3135" />
        <ellipse cx="643" cy="478" rx="3.2" ry="2.4" fill="#3a3c41" />
        <ellipse cx="588" cy="456" rx="3.9" ry="3.0" fill="#7a7d84" />
        <ellipse cx="210" cy="451" rx="6.3" ry="4.7" fill="#7a7d84" />
        <ellipse cx="529" cy="456" rx="7.4" ry="5.6" fill="#2f3135" />
        <ellipse cx="553" cy="477" rx="4.7" ry="3.5" fill="#6b6e75" />
        <ellipse cx="334" cy="447" rx="3.3" ry="2.5" fill="#6b6e75" />
        <ellipse cx="31" cy="460" rx="7.4" ry="5.5" fill="#7a7d84" />
        <ellipse cx="147" cy="434" rx="7.2" ry="5.4" fill="#2f3135" />
        <ellipse cx="484" cy="463" rx="3.2" ry="2.4" fill="#6b6e75" />
        <ellipse cx="142" cy="451" rx="4.3" ry="3.2" fill="#2f3135" />
        <ellipse cx="774" cy="456" rx="4.2" ry="3.2" fill="#2f3135" />
        <ellipse cx="189" cy="439" rx="4.7" ry="3.5" fill="#3a3c41" />
        <ellipse cx="388" cy="454" rx="4.0" ry="3.0" fill="#3a3c41" />
        <ellipse cx="90" cy="469" rx="3.7" ry="2.8" fill="#3a3c41" />
        <ellipse cx="252" cy="460" rx="3.4" ry="2.6" fill="#6b6e75" />
        <ellipse cx="530" cy="464" rx="7.4" ry="5.5" fill="#7a7d84" />
        <ellipse cx="612" cy="465" rx="5.5" ry="4.1" fill="#2f3135" />
        <ellipse cx="581" cy="461" rx="3.2" ry="2.4" fill="#7a7d84" />
        <ellipse cx="589" cy="469" rx="3.7" ry="2.8" fill="#3a3c41" />
        <ellipse cx="660" cy="458" rx="7.5" ry="5.6" fill="#6b6e75" />
        <ellipse cx="86" cy="432" rx="6.2" ry="4.6" fill="#3a3c41" />
        <ellipse cx="370" cy="432" rx="3.1" ry="2.3" fill="#6b6e75" />
        <ellipse cx="399" cy="430" rx="7.0" ry="5.2" fill="#3a3c41" />
        <ellipse cx="531" cy="433" rx="6.7" ry="5.0" fill="#2f3135" />
        <ellipse cx="647" cy="471" rx="4.2" ry="3.1" fill="#6b6e75" />
        <ellipse cx="199" cy="461" rx="5.3" ry="4.0" fill="#7a7d84" />
        <ellipse cx="79" cy="474" rx="4.4" ry="3.3" fill="#3a3c41" />
        <ellipse cx="498" cy="461" rx="3.4" ry="2.5" fill="#6b6e75" />
        <ellipse cx="277" cy="461" rx="6.5" ry="4.8" fill="#6b6e75" />
        <ellipse cx="30" cy="433" rx="4.3" ry="3.3" fill="#3a3c41" />
        <ellipse cx="556" cy="462" rx="4.5" ry="3.3" fill="#2f3135" />
        <ellipse cx="380" cy="452" rx="3.6" ry="2.7" fill="#6b6e75" />
        <ellipse cx="262" cy="434" rx="5.4" ry="4.0" fill="#2f3135" />
        <ellipse cx="376" cy="469" rx="7.8" ry="5.9" fill="#7a7d84" />
        <ellipse cx="790" cy="449" rx="7.6" ry="5.7" fill="#6b6e75" />
        <ellipse cx="78" cy="434" rx="6.7" ry="5.1" fill="#2f3135" />
        <ellipse cx="758" cy="436" rx="7.1" ry="5.3" fill="#2f3135" />
        <ellipse cx="707" cy="464" rx="4.2" ry="3.1" fill="#7a7d84" />
        <ellipse cx="143" cy="476" rx="6.4" ry="4.8" fill="#7a7d84" />
        <ellipse cx="254" cy="437" rx="4.7" ry="3.5" fill="#2f3135" />
        <ellipse cx="114" cy="446" rx="4.6" ry="3.5" fill="#2f3135" />
        <ellipse cx="670" cy="436" rx="7.6" ry="5.7" fill="#3a3c41" />
        <ellipse cx="719" cy="444" rx="4.9" ry="3.6" fill="#7a7d84" />
        <ellipse cx="694" cy="434" rx="7.6" ry="5.7" fill="#2f3135" />
        <ellipse cx="682" cy="443" rx="3.3" ry="2.4" fill="#2f3135" />
        <path d="M14 362q130 8 260-2t270 4t256-2M14 424q140-8 280 4t260-6t246 4" stroke="#fff" strokeOpacity=".28" strokeWidth="2" fill="none" />
      </g>
      <g fontSize="24" fontWeight="800" fill="#fff">
        <text x="40" y="342" fill="#3b2410">Top soil</text>
        <text x="40" y="400">Murrum</text>
        <text x="40" y="462">Hard rock</text>
        <text x="40" y="546">Groundwater</text>
      </g>

      {/* tanker truck */}
      <rect x="140" y="282" width="400" height="12" rx="3" fill="#1c2230" />
      <rect x="148" y="232" width="250" height="56" rx="24" fill="url(#tk)" />
      <rect x="148" y="232" width="250" height="10" rx="5" fill="#3d82e6" opacity=".6" />
      <path d="M160 276h226" stroke="#fff" strokeWidth="3" strokeOpacity=".85" />
      <text x="166" y="266" fontSize="20" fontWeight="900" fill="#fff" letterSpacing="1">AURORA</text>
      <rect x="400" y="236" width="8" height="52" fill="#1a4fb8" />
      <rect x="412" y="226" width="7" height="62" fill="#2b3446" />
      <rect x="422" y="236" width="7" height="52" fill="#2b3446" />
      <rect x="430" y="244" width="22" height="40" rx="6" fill="#1c2230" />
      {/* cab */}
      <path d="M452 288v-80q0-8 8-8h64q8 0 12 8l18 40v40z" fill="#fff" stroke="#c8d4e2" strokeWidth="2" />
      <path d="M496 210h28q5 0 7 5l14 30h-49z" fill="#1d5cc4" />
      <rect x="462" y="212" width="28" height="30" rx="3" fill="#1d5cc4" />
      <rect x="452" y="262" width="102" height="8" fill="#1463d6" />
      <rect x="540" y="274" width="16" height="16" rx="3" fill="#2b3446" />
      <rect x="546" y="252" width="10" height="7" rx="2" fill="#ffd86b" />
      {/* wheels */}
      <g fill="#14171e"><circle cx="190" cy="298" r="19" /><circle cx="236" cy="298" r="19" /><circle cx="508" cy="298" r="19" /></g>
      <g fill="#c4ccd6"><circle cx="190" cy="298" r="8" /><circle cx="236" cy="298" r="8" /><circle cx="508" cy="298" r="8" /></g>
      <g fill="#14171e"><circle cx="190" cy="298" r="3" /><circle cx="236" cy="298" r="3" /><circle cx="508" cy="298" r="3" /></g>

      {/* drill pipe, bit and splash */}
      <rect x="296" y="290" width="18" height="214" fill="url(#pipe)" />
      <rect x="294" y="496" width="22" height="10" rx="2" fill="#d7a43a" />
      <path d="M296 506h18l-9 22z" fill="#e8bf5a" />
      <g fill="#e9f6ff">
        <path d="M300 532q-14-2-24-14q14 4 24 14z" /><path d="M310 532q14-2 24-14q-14 4-24 14z" />
        <path d="M296 540q-16 4-28 0q14-6 28 0z" /><path d="M314 540q16 4 28 0q-14-6-28 0z" />
        <circle className="drop" cx="305" cy="544" r="5" />
      </g>

      {/* mast */}
      <rect x="286" y="70" width="38" height="226" fill="#fff" stroke="#2a3243" strokeWidth="3" />
      <path d="M286 70l38 30M324 100l-38 30M286 130l38 30M324 160l-38 30M286 190l38 30M324 220l-38 30M286 250l38 30" stroke="#2a3243" strokeWidth="3" />
      <rect x="276" y="58" width="58" height="16" rx="3" fill="#1d5cc4" />
      <circle cx="288" cy="66" r="2.5" fill="#fff" /><circle cx="322" cy="66" r="2.5" fill="#fff" />
    </svg>
  );
}
