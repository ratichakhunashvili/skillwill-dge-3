// dav1
// function calculate(...ciprebi) {
//   if (ciprebi.length < 3) {
//     return "minimum 3 cipria sachiro";
//   }

//   const jami = ciprebi[0] + ciprebi[1];
//   let namravli = 1;

//   for (let i = 2; i < ciprebi.length; i++) {
//     namravli *= ciprebi[i];
//   }

//   return [jami, namravli];
// }
// console.log(calculate(2, 3, 4, 5, 6));

// dav2
// function qalaqi(kote) {
//   const { banks } = kote;

//   if (!banks[2]) {
//     return undefined;
//   }

//   const { address } = banks[2];
//   const { city } = address;

//   return city;
// }
// const kote = {
//   name: "kote",
//   banks: [{ address: { city: "Tbilisi" } }, { address: { city: "Bakuriani" } }],
// };
// console.log(qalaqi(kote));

// es cotati gamichirda da AI davixmare, mara gaviazre da mivxvdi yvelapers

function kopireba(obieqti) {
  if (obieqti === null || typeof obieqti !== "object") {
    return obieqti;
  }
  // aq shevamowme primitive iyo tu ara, tu obieqti ar aris mashin egreve abrunebs

  const copy = {}; // aq shevqmeni carieli obieqti romelic sheinaxavs tavdapirveli obieqtis monacemebs rom mere gadaakopiros

  for (const key in obieqti) {
    // aq vamowmeb chemi yvela miwodebul propertis romelic chem obieqtshia
    if (typeof obieqti[key] === "object" && obieqti[key] !== null) {
      copy[key] = kopireba(obieqti[key]);
    } else {
      copy[key] = obieqti[key];
    }
  } // tu property value aris obieqti mashin egreve yvelapers akjopirebs copy const ro shevqmeni mand

  return copy; // da aq rac gadakopirda gadaitans yvelapers am axal obieqttshi da gamova ro calke obieqtia zustad igive propertiebit romlitac original cvladi iyo
}
const rati = {
  name: "rati",
  address: {
    city: "Tbilisi",
    zip: 1234,
  },
};

const copy = kopireba(rati);

console.log(copy);
