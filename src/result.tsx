// --- generert kode ---
import { Fragment, Suspense, createContext, lazy, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import biLogoWhite from "./assets/bi-logo-hvit.png";
import biAccreditationWhite from "./assets/bi-akkreditering-hvit.png";
import sketchMasterImage from "./assets/skisse-masternivaa.png";
import sketchFinansImage from "./assets/skisse-finans.png";
import manualListsImage from "./assets/bachelor-heltid-manuelle-lister.png";
import ungroupedListImage from "./assets/bachelor-heltid-uten-grupper.png";
import { Button, Dialog, DialogCloseButton, DialogContent, DialogHeader, Dropdown, DropdownButton, DropdownItem, DropdownList, Link, Badge, Search } from "@bi-digital/react";
import { ArrowRightIcon, CheckThickIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, CrossThickIcon, RedoIcon } from "@bi-digital/icons";
import { AreaIcon, AreaIconInSvg } from "./areaIcons";
import { placementReasons } from "./placementReasons";

type Status =
  | "Uendret"
  | "Endret navn på fagområde"
  | "1 fagområde prioritert"
  | "Manglet fagområde"
  | "Lagt til ekstra fagområde"
  | "Flyttet til nytt fagområde"
  | "Fagområde fjernet";
type Row = [
  area: string,
  statuses: Status[],
  title: string,
  level: string,
  previous: string,
  alternatives: string,
  subcategories: string,
  reason: string,
  recent: boolean,
  industry: string,
  online: boolean,
];

const rawRows: Row[] = [
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Høyskolekandidat i økonomi og administrasjon", "–", "–", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Regnskap for nyutdannede jurister", "–", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Business Administration", "Bachelor", "Finans, økonomi og styring; Ledelse; Internasjonal Business", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finans", "Bachelor", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Vil du bli statsautorisert regnskapsfører?", "Bachelor", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Økonomi og administrasjon", "Bachelor", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", true],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Siviløkonom", "Bachelor/Master", "Finans, økonomi og styring; Ledelse", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Bedriftsøkonomi", "Bachelor/Årsenhet", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Anvendt mikroøkonomi", "Bachelorkurs", "–", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", true],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Bachelor fintech", "Bachelorkurs", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › Digital transformasjon; Finans, økonomi og regnskap › Fintech", "Handler om teknologi og digital transformasjon i finansnæringen.", false, "Finansnæringen", true],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Bærekraft i kreditt og utlån for bedriftsrådgivere", "Bachelorkurs", "–", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Bærekraftig finans; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "Finansnæringen", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert"], "Bærekraft og finans", "Bachelorkurs", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Bærekraftig finans; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "Finansnæringen", true],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Bærekraftig finans", "Bachelorkurs", "–", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Bærekraftig finans; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "Finansnæringen", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Digital økonomistyring", "Bachelorkurs", "Finans, økonomi og styring", "KI, digitalisering og analytics", "Finans, økonomi og regnskap › Økonomistyring; KI, digitalisering og analytics › Digital transformasjon", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finans", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finans og økonomi", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finansiell analyse og verdsettelse", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finansiell styring", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Kapitalstruktur, obligasjoner og verdsettelse, derfor Finans og investering.", false, "–", true],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert"], "Finansiering, prising og risikostyring av bærekraft", "Bachelorkurs", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Bærekraftig finans; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "Finansnæringen", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finansregnskap og bokføring", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finansregnskap og regnskapsanalyse", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Innføring i bedriftsøkonomi og finans", "Bachelorkurs", "–", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Flyttet til nytt fagområde", "Fagområde fjernet"], "Innføring i bedriftsøkonomi og finans", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Matematikk for økonomer", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Matematisk analyse", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Personlig økonomi", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Prestasjonsstyring", "Bachelorkurs", "Finans, økonomi og styring", "Ledelse", "Finans, økonomi og regnskap › Økonomistyring; Ledelse › Strategisk ledelse", "Handler om budsjett, nøkkeltall og oppfølging av økonomisk resultat, derfor Økonomistyring. Styring av enheter og resultater er også et lederansvar, så Ledelse er ekstra fagområde.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Regnskapsføring i næring", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Samfunnsøkonomi I", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Samfunnsøkonomi II", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Strategisk økonomistyring", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Økonomistyring", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", true],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Styrekompetanse", "Bachelorkurs", "Finans, økonomi og styring; Organisasjonsutvikling og Human Resource Management", "Ledelse; Strategi, innovasjon og bærekraft; Juss, skatt og eiendom", "Finans, økonomi og regnskap › Bedriftsøkonomi; Ledelse › Strategisk ledelse; Strategi, innovasjon og bærekraft › Strategi; Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Handler om styrearbeid, eierstyring og governance.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Business", "Master", "Finans, økonomi og styring; Ledelse; Markedsføring, kommunikasjon og kultur; Organisasjonsutvikling og Human Resource Management; Eiendom, varehandel og forretningsjus; Strategi, innovasjon og bærekraft", "Ledelse", "Finans, økonomi og regnskap › Bedriftsøkonomi; Ledelse › Generell ledelse og lederutdanning", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning. Fagområder som markedsføring og HR kommer i tillegg gjennom hvilken major man velger.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert"], "Bærekraft og finans", "Master", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Bærekraftig finans; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finans", "Master", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Major in Accounting and Business Control", "Master", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Major in Economics", "Master", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Major in Finance", "Master", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Quantitative Finance", "Master", "Finans, økonomi og styring; Digitalisering og Analytics", "KI, digitalisering og analytics", "Finans, økonomi og regnskap › Finans og investering; KI, digitalisering og analytics › Data science og analytics", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Regnskap og revisjon", "Master", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Regnskap og revisjon +1-modellen", "Master", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Anvendt økonomi", "Masterkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Det verdiskapende styret", "Masterkurs", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Ledelse; Strategi, innovasjon og bærekraft; Juss, skatt og eiendom", "Finans, økonomi og regnskap › Bedriftsøkonomi; Ledelse › Strategisk ledelse; Strategi, innovasjon og bærekraft › Strategi; Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Handler om styrearbeid, eierstyring og governance.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert"], "Finansiell strategi", "Masterkurs", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Finans og investering; Strategi, innovasjon og bærekraft › Strategi", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Global økonomi", "Masterkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", false],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert", "Fagområde fjernet"], "Governance: Risikostyring, compliance og internrevisjon", "Masterkurs", "Eiendom, varehandel og forretningsjus; Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Compliance; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om risikostyring, compliance og internrevisjon.", false, "–", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Master fintech", "Masterkurs", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › Digital transformasjon; Finans, økonomi og regnskap › Fintech", "Handler om teknologi og digital transformasjon i finansnæringen.", false, "Finansnæringen", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Økonomi for beslutningstakere", "Masterkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Økonomistyring", "Budsjettering, kostnads- og lønnsomhetsanalyse, derfor Økonomistyring og bedriftsøkonomi.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Rådgivning og risiko", "Kurs uten studiepoeng", "–", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Finans og investering; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om finans og investering, med bærekraft som tema.", true, "Finansnæringen", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Finans", "PhD", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Finans og investering", "Handler om finans, investering, bank eller finansnæringen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Regnskap", "PhD", "–", "–", "Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om regnskap, bokføring eller revisjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Samfunnsøkonomi", "PhD", "–", "–", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om økonomisk teori og samfunnsøkonomi.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Manglet fagområde"], "Qualifying Year at American College of Norway", "–", "–", "–", "Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om bedriftsøkonomi, budsjett og beslutningsstøtte, eller er en bred økonomiutdanning.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Bærekraftig økonomisk utvikling", "Bachelorkurs", "Finans, økonomi og styring", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk; Strategi, innovasjon og bærekraft › Bærekraft", "Makroøkonomi (vekst, statsfinanser) med bærekraft som perspektiv.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Lagt til ekstra fagområde"], "Marked, kriser og bærekraft", "Bachelorkurs", "Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk; Strategi, innovasjon og bærekraft › Bærekraft", "Innsikt i markedsøkonomi som økonomisk system.", false, "–", true],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde", "Fagområde fjernet"], "Grunnkurs i ledelse og kvalitet i helse- og omsorgstjenesten", "Bachelor", "Offentlig sektor; Organisasjonsutvikling og Human Resource Management", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Helseledelse, kvalitet og utvikling", "Bachelorkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Lagt til ekstra fagområde"], "Ledelse av tjenesteutvikling og innovasjonsprosesser i helsetjenesten", "Bachelorkurs", "Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft; Ledelse", "Helse, skole og barnehage › Helse; Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Helseledelse", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Ledelse av profesjonsfellesskap og læreplanarbeid", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Skole og barnehage; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere i skole og barnehage.", false, "Skole og barnehage", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Ledelse av utviklings- og endringsarbeid", "Masterkurs", "Offentlig sektor", "HR og organisasjonsutvikling; Ledelse", "Helse, skole og barnehage › Skole og barnehage; HR og organisasjonsutvikling › Endringsledelse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot skole- og barnehageledere (kursbeskrivelsen).", false, "Skole og barnehage", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Lederkurs for allmennleger", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Lederkurs for kommunehelsetjenesten", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Lederkurs for tannleger i offentlig og privat sektor", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere og fagfolk i helsetjenesten.", false, "Helse og omsorg", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Nasjonal rektorutdanning", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Skole og barnehage; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere i skole og barnehage.", false, "Skole og barnehage", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Nasjonal styrerutdanning", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Skole og barnehage; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere i skole og barnehage.", false, "Skole og barnehage", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Pedagogisk ledelse og læringsmiljø i barnehagen", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Skole og barnehage; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere i skole og barnehage.", false, "Skole og barnehage", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Utdanningsledelse og strategisk utvikling", "Masterkurs", "Offentlig sektor", "Ledelse; Strategi, innovasjon og bærekraft", "Helse, skole og barnehage › Skole og barnehage; Ledelse › Helse-, skole- og barnehageledelse; Strategi, innovasjon og bærekraft › Strategi", "Rettet mot ledere i skole og barnehage.", false, "Skole og barnehage", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Motivasjon og selvledelse", "Bachelor", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Lederferdigheter og kommunikasjon", "Handler om arbeidsmiljø, trivsel og arbeidsglede.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Organisasjonspsykologi, HR og ledelse", "Bachelor", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Organisasjonspsykologi; Ledelse › Teamledelse og prestasjon", "Handler om organisasjonspsykologi og atferd i organisasjoner.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Arbeidsglede i praksis", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om arbeidsmiljø, trivsel og arbeidsglede.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Flyttet til nytt fagområde"], "Consulting - Verktøy og teknikker", "Bachelorkurs", "Finans, økonomi og styring", "–", "Strategi, innovasjon og bærekraft › Strategi", "Konsulentverktøy og problemløsning, nær strategi- og analysefaget.", false, "–", true],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Endringsledelse i praksis", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Endringsledelse; Ledelse › Endringsledelse", "Handler om endring i organisasjoner og rådgivning.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Manglet fagområde"], "HR og personalledelse", "Bachelorkurs", "–", "Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Ledelse › Generell ledelse og lederutdanning", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "HRM og arbeidsrett", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Juss, skatt og eiendom; Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Juss, skatt og eiendom › Arbeidsrett; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "HRM", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Lagt til ekstra fagområde"], "Ledelse og endring", "Bachelorkurs", "Ledelse", "Ledelse", "HR og organisasjonsutvikling › Endringsledelse; Ledelse › Endringsledelse", "Handler om endring i organisasjoner og rådgivning.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Flyttet til nytt fagområde"], "Organisasjonsatferd og ledelse", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "Ledelse", "HR og organisasjonsutvikling › Organisasjonspsykologi; Ledelse › Teamledelse og prestasjon", "Handler om organisasjonspsykologi og atferd i organisasjoner.", false, "–", true],
  ["HR og organisasjonsutvikling", ["Endret navn på fagområde"], "Praktisk HR og ledelse", "Bachelorkurs", "Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Endret navn på fagområde"], "Prestasjoner og arbeidsglede", "Bachelorkurs", "Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Teamledelse og prestasjon", "Handler om arbeidsmiljø, trivsel og arbeidsglede.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Lagt til ekstra fagområde"], "Rekruttering og onboarding", "Bachelorkurs", "Ledelse", "Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Endret navn på fagområde"], "Kunstig intelligent organisasjonspsykologi", "Master", "Organisasjonsutvikling og Human Resource Management", "KI, digitalisering og analytics", "HR og organisasjonsutvikling › Organisasjonspsykologi; KI, digitalisering og analytics › KI", "Handler om organisasjonspsykologi og atferd i organisasjoner.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Leadership and Organisational Psychology", "Master", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Organisasjonspsykologi; Ledelse › Teamledelse og prestasjon", "Handler om organisasjonspsykologi og atferd i organisasjoner.", true, "–", false],
  ["HR og organisasjonsutvikling", ["Endret navn på fagområde"], "Arbeidsglede og livskvalitet", "Masterkurs", "Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om arbeidsmiljø, trivsel og arbeidsglede.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert", "Fagområde fjernet"], "Consulting", "Masterkurs", "Ledelse; Prosjektledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Endringsledelse; Ledelse › Endringsledelse", "Rådgivning og endring i organisasjoner, med ledelsesteori.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Endringsledelse", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Endringsledelse; Ledelse › Endringsledelse", "Handler om endring i organisasjoner og rådgivning.", false, "–", false],
  ["HR og organisasjonsutvikling", ["Endret navn på fagområde"], "HMS i et ledelsesperspektiv", "Masterkurs", "Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om arbeidsmiljø, trivsel og arbeidsglede.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "HRM", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › HR og personalledelse; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om HR og personalarbeid.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Helsefremmende ledelse", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om helsefremmende arbeidsmiljø og sykefravær generelt, ikke ledelse i helsesektoren (kursbeskrivelsen).", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Samspill og ledelse", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Organisasjonspsykologi; Ledelse › Teamledelse og prestasjon", "Bygger på organisasjonspsykologi og gruppedynamikk.", false, "–", false],
  ["HR og organisasjonsutvikling", ["1 fagområde prioritert"], "Ytringsklima og ledelse", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse", "HR og organisasjonsutvikling › Arbeidsmiljø; Ledelse › Medarbeiderledelse og arbeidsmiljø", "Handler om psykologisk trygghet og ytringsklima i organisasjoner. Flyttet fra Ledelse, siden temaet er arbeidsmiljøet mer enn lederrollen.", true, "–", false],
  ["Juss, skatt og eiendom", ["Endret navn på fagområde"], "Eiendomsmegling, jus og økonomi", "Bachelor", "Eiendom, varehandel og forretningsjus", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Eiendomsmegling; Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om eiendomsmegling og eiendomsjus.", false, "Eiendom", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Forretningsjus og økonomi", "Bachelor", "Finans, økonomi og styring", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap; Finans, økonomi og regnskap › Bedriftsøkonomi", "Jus er hovedtemaet.", false, "–", false],
  ["Juss, skatt og eiendom", ["Flyttet til nytt fagområde"], "Personvern og GDPR", "Bachelor", "Finans, økonomi og styring", "KI, digitalisering og analytics", "Juss, skatt og eiendom › Compliance; KI, digitalisering og analytics › Ansvarlig KI og personvern", "Handler om etterlevelse av regelverk som hvitvasking, personvern og digital regulering.", false, "–", false],
  ["Juss, skatt og eiendom", ["Endret navn på fagområde"], "Rettsvitenskap", "Bachelor", "Eiendom, varehandel og forretningsjus", "–", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Jus er hovedtemaet.", false, "–", false],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Arbeidsrett: Lover og regulering", "Bachelorkurs", "–", "–", "Juss, skatt og eiendom › Arbeidsrett", "Handler om arbeidsrettslige regler.", false, "–", false],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert"], "Arbeidsrett: Omstilling og nedbemanning", "Bachelorkurs", "Eiendom, varehandel og forretningsjus; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Juss, skatt og eiendom › Arbeidsrett; HR og organisasjonsutvikling › HR og personalledelse", "Handler om arbeidsrettslige regler.", false, "–", false],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert", "Fagområde fjernet"], "Foretaksrett", "Bachelorkurs", "Eiendom, varehandel og forretningsjus; Finans, økonomi og styring", "–", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Jus er hovedtemaet.", false, "–", true],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert", "Fagområde fjernet"], "Forretningsjus", "Bachelorkurs", "Eiendom, varehandel og forretningsjus; Finans, økonomi og styring", "–", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Jus er hovedtemaet.", false, "–", true],
  ["Juss, skatt og eiendom", ["Endret navn på fagområde"], "Jus og eiendomsmegling", "Bachelorkurs", "Eiendom, varehandel og forretningsjus", "–", "Juss, skatt og eiendom › Eiendomsmegling", "Handler om eiendomsmegling og eiendomsjus.", false, "Eiendom", false],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Økonomisk kriminalitet i finansnæringen", "Bachelorkurs", "–", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Compliance; Finans, økonomi og regnskap › Finansiell kriminalitet og compliance", "Handler om etterlevelse av regelverk som hvitvasking, personvern og digital regulering.", false, "Finansnæringen", false],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert", "Fagområde fjernet"], "Forretningsjus og økonomi", "Master", "Eiendom, varehandel og forretningsjus; Finans, økonomi og styring", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap; Finans, økonomi og regnskap › Bedriftsøkonomi", "Jus er hovedtemaet.", false, "–", false],
  ["Juss, skatt og eiendom", ["Endret navn på fagområde"], "Rettsvitenskap", "Master", "Eiendom, varehandel og forretningsjus", "–", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap", "Jus er hovedtemaet.", false, "–", false],
  ["Juss, skatt og eiendom", ["1 fagområde prioritert"], "Arbeidsrett og arbeidsliv", "Masterkurs", "Eiendom, varehandel og forretningsjus; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Juss, skatt og eiendom › Arbeidsrett; HR og organisasjonsutvikling › HR og personalledelse", "Handler om arbeidsrettslige regler.", false, "–", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Juss for ledere", "Masterkurs", "Offentlig sektor", "Juss, skatt og eiendom; Ledelse", "Helse, skole og barnehage › Skole og barnehage; Juss, skatt og eiendom › Arbeidsrett; Ledelse › Helse-, skole- og barnehageledelse", "Rettet mot ledere i skole og barnehage, med arbeidsrettslig vekt.", false, "Skole og barnehage", false],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Regelverk og risikoer", "Kurs uten studiepoeng", "–", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Compliance; Finans, økonomi og regnskap › Finansiell kriminalitet og compliance", "Handler om etterlevelse av regelverk som hvitvasking, personvern og digital regulering.", false, "Finansnæringen", true],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Rettslige rammebetingelser", "Kurs uten studiepoeng", "–", "Strategi, innovasjon og bærekraft", "Juss, skatt og eiendom › Compliance; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om etterlevelse av regelverk som hvitvasking, personvern og digital regulering.", false, "Finansnæringen", true],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Skatt og avgift", "Bachelorkurs", "Finans, økonomi og styring", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", true],
  ["Juss, skatt og eiendom", ["Flyttet til nytt fagområde"], "Master of Management med spesialisering i skatte- og avgiftsrett", "Master", "Finans, økonomi og styring", "Ledelse", "Juss, skatt og eiendom › Skatt og avgift; Ledelse › Generell ledelse og lederutdanning", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Merverdiavgift II", "Master", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Internasjonal skatterett", "Masterkurs", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Internprising", "Masterkurs", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Merverdiavgift", "Masterkurs", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Selskaps- og næringsbeskatning I", "Masterkurs", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Skatteprosess", "Masterkurs", "Finans, økonomi og styring; Offentlig sektor", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Skatt og avgift; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om skatte- og avgiftsregler.", false, "–", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Digital Compliance", "Bachelorkurs", "Finans, økonomi og styring; Digitalisering og Analytics", "KI, digitalisering og analytics", "Juss, skatt og eiendom › Compliance; KI, digitalisering og analytics › Digital transformasjon", "Handler om lover og forskrifter (GDPR, IT-kontrakter, opphavsrett), ikke finansiell styring.", false, "–", false],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Risikobasert tilnærming", "Kurs uten studiepoeng", "–", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Compliance; Finans, økonomi og regnskap › Finansiell kriminalitet og compliance", "Handler om hvitvaskingsloven og compliance. Flyttet fra Finans, og søsterkurs ligger i Juss.", false, "Finansnæringen", false],
  ["Juss, skatt og eiendom", ["Manglet fagområde"], "Utvalgte praktiske problemstillinger", "Årsenhet", "–", "Finans, økonomi og regnskap", "Juss, skatt og eiendom › Compliance; Finans, økonomi og regnskap › Finansiell kriminalitet og compliance", "Handler om hvitvaskingsloven, taushetsplikt og tilsyn.", false, "Finansnæringen", false],
  ["Juss, skatt og eiendom", ["Lagt til ekstra fagområde"], "Markedsrett og etikk", "Bachelorkurs", "Finans, økonomi og styring; Markedsføring, kommunikasjon og kultur", "Markedsføring, kommunikasjon og kultur", "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap; Markedsføring, kommunikasjon og kultur › Markedsføring", "Juridisk rammeverk (avtalerett, kjøpsrett, markedsføringsloven).", false, "–", true],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Bachelor of Data Science for Business", "Bachelor", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Data science og analytics", "Handler om dataanalyse, data science og maskinlæring.", false, "–", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Digital Business", "Bachelor", "Finans, økonomi og styring; Digitalisering og Analytics; Internasjonal Business", "–", "KI, digitalisering og analytics › Digital transformasjon", "Handler om digitalisering og digital transformasjon.", false, "–", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "AI i finansnæringen", "Bachelorkurs", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › KI; Finans, økonomi og regnskap › Fintech", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", true, "Finansnæringen", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Bachelor digital transformasjon", "Bachelorkurs", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › Digital transformasjon; Finans, økonomi og regnskap › Fintech", "Handler om digitalisering og digital transformasjon.", false, "Finansnæringen", false],
  ["KI, digitalisering og analytics", ["Flyttet til nytt fagområde"], "Kunstig intelligens for økt produktivitet", "Bachelorkurs", "Ledelse", "–", "KI, digitalisering og analytics › KI", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Kunstig intelligens i praksis", "Bachelorkurs", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › KI", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Lagt til ekstra fagområde"], "Kvalitativ metode: Dypere innsikt", "Bachelorkurs", "Digitalisering og Analytics", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt; KI, digitalisering og analytics › Statistikk og metode", "Metodekurs for innsikt i kunder og marked.", false, "–", true],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Maskinlæring og anvendelser i finansnæringen", "Bachelorkurs", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › KI; Finans, økonomi og regnskap › Fintech", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", true, "Finansnæringen", false],
  ["Markedsføring, kommunikasjon og kultur", ["Lagt til ekstra fagområde"], "Metode og innsikt", "Bachelorkurs", "Digitalisering og Analytics", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt; KI, digitalisering og analytics › Statistikk og metode", "Metodekurs for innsikt i kunder og marked.", false, "–", true],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Metode og statistisk dataanalyse", "Bachelorkurs", "Finans, økonomi og styring; Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Statistikk og metode", "Handler om statistikk og forskningsmetode.", false, "–", true],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Statistikk", "Bachelorkurs", "Finans, økonomi og styring; Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Statistikk og metode", "Handler om statistikk og forskningsmetode.", false, "–", true],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert"], "Statistikk for økonomer", "Bachelorkurs", "Finans, økonomi og styring; Digitalisering og Analytics", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › Statistikk og metode; Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om statistikk og forskningsmetode.", false, "–", true],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Verdiskaping med KI", "Bachelorkurs", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › KI", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Business Analytics", "Master", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Data science og analytics", "Handler om dataanalyse, data science og maskinlæring.", false, "–", false],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Data Science for Business", "Master", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Data science og analytics", "Handler om dataanalyse, data science og maskinlæring.", false, "–", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "AI for Strategic Marketing Leadership", "Masterkurs", "Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "Ledelse; Markedsføring, kommunikasjon og kultur", "KI, digitalisering og analytics › KI; Ledelse › Generell ledelse og lederutdanning; Markedsføring, kommunikasjon og kultur › Markedsføring", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert"], "Analytics and AI for Strategic Management", "Masterkurs", "Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "Strategi, innovasjon og bærekraft; Ledelse", "KI, digitalisering og analytics › Data science og analytics; Strategi, innovasjon og bærekraft › Strategi; Ledelse › Strategisk ledelse", "Handler om dataanalyse, data science og maskinlæring.", true, "–", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Corporate Business Analytics", "Masterkurs", "Finans, økonomi og styring; Digitalisering og Analytics", "–", "KI, digitalisering og analytics › Data science og analytics", "Handler om dataanalyse, data science og maskinlæring.", false, "–", false],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Digitalisering, personvern og kunstig intelligens", "Masterkurs", "Digitalisering og Analytics", "Juss, skatt og eiendom", "KI, digitalisering og analytics › Ansvarlig KI og personvern; Juss, skatt og eiendom › Compliance", "Handler om etikk, regulering og personvern i KI.", true, "–", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Generative AI for Business", "Masterkurs", "Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "–", "KI, digitalisering og analytics › KI", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Master digital transformasjon", "Masterkurs", "–", "–", "KI, digitalisering og analytics › Digital transformasjon", "Handler om digitalisering og digital transformasjon.", false, "Finansnæringen", false],
  ["KI, digitalisering og analytics", ["1 fagområde prioritert", "Fagområde fjernet"], "Responsible AI Leadership", "Masterkurs", "Eiendom, varehandel og forretningsjus; Finans, økonomi og styring; Digitalisering og Analytics", "Ledelse; Juss, skatt og eiendom", "KI, digitalisering og analytics › Ansvarlig KI og personvern; Ledelse › Generell ledelse og lederutdanning; Juss, skatt og eiendom › Compliance", "Handler om etikk, regulering og personvern i KI.", true, "–", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Digital transformasjon i finansnæringen", "Kurs uten studiepoeng", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › Digital transformasjon; Finans, økonomi og regnskap › Fintech", "Handler om digitalisering og digital transformasjon.", false, "Finansnæringen", true],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Grunnleggende teknologiforståelse", "Kurs uten studiepoeng", "–", "Finans, økonomi og regnskap", "KI, digitalisering og analytics › KI; Finans, økonomi og regnskap › Fintech", "Innholdet er maskinlæring og AI, anvendt i finansnæringen.", true, "Finansnæringen", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Etikk og regulering i AI", "Årsenhet", "–", "Juss, skatt og eiendom", "KI, digitalisering og analytics › Ansvarlig KI og personvern; Juss, skatt og eiendom › Compliance", "Handler om etikk, regulering og personvern i KI.", true, "Finansnæringen", false],
  ["KI, digitalisering og analytics", ["Endret navn på fagområde"], "Prototyping med KI", "Årsenhet", "Digitalisering og Analytics", "–", "KI, digitalisering og analytics › KI", "Handler om kunstig intelligens, maskinlæring og bruken av dem.", false, "–", false],
  ["KI, digitalisering og analytics", ["Manglet fagområde"], "Data and Decision Science", "PhD", "–", "–", "KI, digitalisering og analytics › Data science og analytics", "Handler om dataanalyse, data science og maskinlæring.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Effektive team", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Ledelse › Teamledelse og prestasjon; HR og organisasjonsutvikling › Organisasjonspsykologi", "Handler om team, tillit og konflikthåndtering på arbeidsplassen. Flyttet fra HR og organisasjonsutvikling, siden team og prestasjon nå eies av Ledelse.", true, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Forhandling og forhandlingsteknikk", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "–", "Ledelse › Lederferdigheter og kommunikasjon", "Handler om forhandling som lederferdighet. Flyttet fra HR og organisasjonsutvikling, siden påvirkning og forhandling nå eies av Ledelse.", true, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Prestasjonsledelse", "Bachelorkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Ledelse › Teamledelse og prestasjon; HR og organisasjonsutvikling › HR og personalledelse", "Handler om å motivere og utvikle medarbeidere med styrkebasert ledelse. Flyttet fra HR og organisasjonsutvikling, siden team og prestasjon nå eies av Ledelse.", true, "–", false],
  ["Ledelse", ["Uendret"], "Bachelor in Management", "Bachelor", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["Flyttet til nytt fagområde"], "Effektiv og bærekraftig prosjektpraksis", "Bachelorkurs", "Prosjektledelse", "Strategi, innovasjon og bærekraft", "Ledelse › Prosjektledelse; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om prosjektpraksis.", false, "–", false],
  ["Ledelse", ["Uendret"], "Grunnutdanning i ledelse", "Bachelorkurs", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", true, "–", false],
  ["Ledelse", ["Uendret"], "Grunnutdanning i ledelse – nettstudium", "Bachelorkurs", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", true, "–", true],
  ["Ledelse", ["Uendret"], "Leadership in Action", "Bachelorkurs", "Ledelse", "–", "Ledelse › Lederferdigheter og kommunikasjon", "Handler om lederskap og lederrollen.", true, "–", false],
  ["Ledelse", ["Uendret"], "Ledelse i teori og praksis", "Bachelorkurs", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", true, "–", false],
  ["Ledelse", ["Uendret"], "Ledertrening, personlig utvikling og coaching", "Bachelorkurs", "Ledelse", "–", "Ledelse › Lederferdigheter og kommunikasjon", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["Uendret"], "Nye forventninger til ledelse", "Bachelorkurs", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Prosjektledelse", "Bachelorkurs", "Ledelse; Prosjektledelse", "–", "Ledelse › Prosjektledelse", "Handler om å lede prosjekter.", false, "–", false],
  ["Ledelse", ["Manglet fagområde"], "Prosjektledelse", "Bachelorkurs", "–", "–", "Ledelse › Prosjektledelse", "Handler om å lede prosjekter.", false, "–", true],
  ["Ledelse", ["1 fagområde prioritert"], "Prosjektlederskap, prosjektteam og smidighet", "Bachelorkurs", "Ledelse; Prosjektledelse", "–", "Ledelse › Prosjektledelse", "Handler om å lede prosjekter.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Verdiskapende prosjektledelse", "Bachelorkurs", "Ledelse; Prosjektledelse", "–", "Ledelse › Prosjektledelse", "Handler om å lede prosjekter.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Executive MBA", "Master", "Ledelse; Strategi, innovasjon og bærekraft; Internasjonal Business", "Strategi, innovasjon og bærekraft; Finans, økonomi og regnskap", "Ledelse › Generell ledelse og lederutdanning; Strategi, innovasjon og bærekraft › Strategi; Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Lagt til ekstra fagområde"], "Major in Leadership, Change and Analytics", "Master", "Ledelse; Organisasjonsutvikling og Human Resource Management", "Ledelse; HR og organisasjonsutvikling; KI, digitalisering og analytics", "Finans, økonomi og regnskap › Bedriftsøkonomi; Ledelse › Endringsledelse; HR og organisasjonsutvikling › Endringsledelse; KI, digitalisering og analytics › Data science og analytics", "Major i Master in Business, plassert sammen med selve graden og Siviløkonom.", true, "–", false],
  ["Ledelse", ["Uendret"], "Master of Management", "Master", "Ledelse", "Strategi, innovasjon og bærekraft; Finans, økonomi og regnskap", "Ledelse › Generell ledelse og lederutdanning; Strategi, innovasjon og bærekraft › Strategi; Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Effektiv ledelse, påvirkning og innflytelse", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "–", "Ledelse › Lederferdigheter og kommunikasjon", "Handler om lederens kommunikasjon, påvirkning og forhandling.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Ledelse; makt og mening", "Masterkurs", "Ledelse; Prosjektledelse", "–", "Ledelse › Lederferdigheter og kommunikasjon", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Lederskap i uforutsigbare omgivelser", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Ledelse › Lederferdigheter og kommunikasjon; HR og organisasjonsutvikling › Endringsledelse", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["Uendret"], "Prestasjoner og utviklingsledelse", "Masterkurs", "Ledelse", "HR og organisasjonsutvikling", "Ledelse › Teamledelse og prestasjon; HR og organisasjonsutvikling › HR og personalledelse", "Handler om å lede team og prestasjoner.", false, "–", false],
  ["Ledelse", ["Manglet fagområde"], "Prosjektledelse", "Masterkurs", "–", "–", "Ledelse › Prosjektledelse", "Handler om å lede prosjekter.", false, "–", false],
  ["Ledelse", ["Uendret"], "Teamledelse", "Masterkurs", "Ledelse", "HR og organisasjonsutvikling", "Ledelse › Teamledelse og prestasjon; HR og organisasjonsutvikling › Organisasjonspsykologi", "Handler om å lede team og prestasjoner.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Tilstedeværende ledelse", "Masterkurs", "Ledelse; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Ledelse › Lederferdigheter og kommunikasjon; HR og organisasjonsutvikling › Organisasjonspsykologi", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["Uendret"], "Årsenhet i ledelse", "Årsenhet", "Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert"], "Ledelse og organisasjon", "PhD", "Ledelse; Organisasjonsutvikling og Human Resource Management", "HR og organisasjonsutvikling", "Ledelse › Generell ledelse og lederutdanning; HR og organisasjonsutvikling › Organisasjonspsykologi", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Multicultural Leadership", "Masterkurs", "Ledelse; Strategi, innovasjon og bærekraft; Internasjonal Business", "Markedsføring, kommunikasjon og kultur", "Ledelse › Lederferdigheter og kommunikasjon; Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business", "Handler om lederskap og lederrollen.", false, "–", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Ledelse i vår tid for finansnæringen", "Masterkurs", "Finans, økonomi og styring; Ledelse", "–", "Ledelse › Generell ledelse og lederutdanning", "Handler om lederrollen og selvinnsikt, ikke finans.", false, "Finansnæringen", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Leading in the Age of AI", "Masterkurs", "Ledelse; Strategi, innovasjon og bærekraft; Organisasjonsutvikling og Human Resource Management; Digitalisering og Analytics", "KI, digitalisering og analytics", "Ledelse › Generell ledelse og lederutdanning; KI, digitalisering og analytics › KI", "Lederrollen i møte med KI er hovedtemaet.", true, "–", false],
  ["Helse, skole og barnehage", ["Flyttet til nytt fagområde"], "Ledelse av tjenesteutvikling", "Masterkurs", "Offentlig sektor", "Ledelse", "Helse, skole og barnehage › Helse; Ledelse › Helse-, skole- og barnehageledelse", "Ledelse av tjenesteutvikling i helsesektoren.", false, "Helse og omsorg", false],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Kommunikasjon for ledere og organisasjoner", "Bachelorkurs", "Ledelse; Markedsføring, kommunikasjon og kultur; Organisasjonsutvikling og Human Resource Management", "Markedsføring, kommunikasjon og kultur", "Ledelse › Lederferdigheter og kommunikasjon; Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon for ledere og organisasjoner. Flyttet fra Markedsføring, kommunikasjon og kultur, siden Ledelse eier kommunikasjon for ledere.", true, "–", true],
  ["Ledelse", ["1 fagområde prioritert", "Fagområde fjernet"], "Muntlig gjennomslag for ledere", "Bachelorkurs", "Ledelse; Markedsføring, kommunikasjon og kultur; Organisasjonsutvikling og Human Resource Management", "Markedsføring, kommunikasjon og kultur", "Ledelse › Lederferdigheter og kommunikasjon; Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om muntlig gjennomslag og kommunikasjon for ledere. Flyttet fra Markedsføring, kommunikasjon og kultur, siden Ledelse eier kommunikasjon for ledere.", true, "–", false],
  ["Ledelse", ["Lagt til ekstra fagområde"], "Retorikk, kommunikasjon og ledelse", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "Markedsføring, kommunikasjon og kultur", "Ledelse › Lederferdigheter og kommunikasjon; Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om retorikk og kommunikasjon i lederrollen. Flyttet fra Markedsføring, kommunikasjon og kultur, siden Ledelse eier kommunikasjon for ledere.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Manglet fagområde"], "Bachelor i markedsføringsledelse, 3. studieår", "–", "–", "Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Ledelse › Generell ledelse og lederutdanning", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Manglet fagområde"], "Markedskandidat", "–", "–", "–", "Markedsføring, kommunikasjon og kultur › Markedsføring", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Digital kommunikasjon og markedsføring", "Bachelor", "Markedsføring, kommunikasjon og kultur", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Markedsføring; KI, digitalisering og analytics › Digital transformasjon", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Markedsføringsledelse", "Bachelor", "Markedsføring, kommunikasjon og kultur", "Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Ledelse › Generell ledelse og lederutdanning", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Lagt til ekstra fagområde"], "Markedsøkonomi", "Bachelor/Årsenhet", "Finans, økonomi og styring", "Finans, økonomi og regnskap", "Markedsføring, kommunikasjon og kultur › Markedsføring; Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Business Communication: Culture and Ethics", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur; Internasjonal Business", "–", "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business", "Handler om kultur eller har internasjonal vinkling.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Digital Marketing Management", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "KI, digitalisering og analytics; Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; KI, digitalisering og analytics › Digital transformasjon; Ledelse › Generell ledelse og lederutdanning", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Digital Marketing Tools and AI", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Markedsføring; KI, digitalisering og analytics › KI", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Forbrukerpsykologi", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt", "Handler om markedsinnsikt: kunder, forbrukeratferd og markedsanalyse.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "KI i markedsføring", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Markedsføring; KI, digitalisering og analytics › KI", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Kunderelasjoner på bedriftsmarkedet", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt", "Handler om markedsinnsikt: kunder, forbrukeratferd og markedsanalyse.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Markedsføring", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Markedsføring", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Markedsføring og kunderelasjoner", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt", "Handler om markedsinnsikt: kunder, forbrukeratferd og markedsanalyse.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Markedsføringsledelse og strategi", "Bachelorkurs", "Finans, økonomi og styring; Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft; Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Strategi, innovasjon og bærekraft › Strategi; Ledelse › Strategisk ledelse", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Markedsføringsledelse og strategi", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur", "Strategi, innovasjon og bærekraft; Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Strategi, innovasjon og bærekraft › Strategi; Ledelse › Strategisk ledelse", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert"], "Marketing Analytics", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur; Digitalisering og Analytics", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt; KI, digitalisering og analytics › Data science og analytics", "Handler om markedsinnsikt: kunder, forbrukeratferd og markedsanalyse.", true, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Marketing Communication", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft", "–", "Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon, retorikk og presentasjon.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Merkevareledelse", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft", "Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Ledelse › Generell ledelse og lederutdanning", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", false, "–", true],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "BI–Luiss Joint Master in Marketing", "Master", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Markedsføring", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Business Communication", "Master", "Ledelse; Markedsføring, kommunikasjon og kultur; Digitalisering og Analytics", "–", "Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon, retorikk og presentasjon.", false, "–", false],
  ["Finans, økonomi og regnskap", ["Lagt til ekstra fagområde"], "Major in Marketing", "Master", "Markedsføring, kommunikasjon og kultur", "Markedsføring, kommunikasjon og kultur", "Finans, økonomi og regnskap › Bedriftsøkonomi; Markedsføring, kommunikasjon og kultur › Markedsføring", "Major i Master in Business, plassert sammen med selve graden og Siviløkonom.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Strategic Marketing Management", "Master", "Markedsføring, kommunikasjon og kultur", "Strategi, innovasjon og bærekraft; Ledelse", "Markedsføring, kommunikasjon og kultur › Markedsføring; Strategi, innovasjon og bærekraft › Strategi; Ledelse › Strategisk ledelse", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Lagt til ekstra fagområde"], "Customer and Market analytics", "Masterkurs", "Digitalisering og Analytics", "KI, digitalisering og analytics", "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt; KI, digitalisering og analytics › Data science og analytics", "Handler om markedsinnsikt: kunder, forbrukeratferd og markedsanalyse.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Markedsstrategi - innsikt, posisjonering og vekst", "Masterkurs", "Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "Strategi, innovasjon og bærekraft", "Markedsføring, kommunikasjon og kultur › Markedsføring; Strategi, innovasjon og bærekraft › Strategi", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Strategisk historiefortelling", "Masterkurs", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon, retorikk og presentasjon.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["1 fagområde prioritert", "Fagområde fjernet"], "Strategisk kommunikasjon", "Masterkurs", "Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft", "–", "Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon, retorikk og presentasjon.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Kommunikasjon", "PhD", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kommunikasjon", "Handler om kommunikasjon, retorikk og presentasjon.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Markedsføring", "PhD", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Markedsføring", "Handler om markedsføring, fra merkevare og strategi til digitale kanaler.", true, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "International Management", "Bachelor", "Markedsføring, kommunikasjon og kultur", "Ledelse", "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business; Ledelse › Generell ledelse og lederutdanning", "Handler om kultur eller har internasjonal vinkling.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Uendret"], "Summer School at BI", "Bachelor", "Markedsføring, kommunikasjon og kultur", "–", "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business", "Handler om kultur eller har internasjonal vinkling.", false, "–", false],
  ["Markedsføring, kommunikasjon og kultur", ["Manglet fagområde"], "Kulturforståelse, forhandlinger og etisk refleksjon", "Masterkurs", "–", "Sikkerhet og beredskap", "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business; Sikkerhet og beredskap › Sikkerhetsledelse og cybersikkerhet", "Handler om kultur eller har internasjonal vinkling.", false, "–", false],
  ["Sikkerhet og beredskap", ["Manglet fagområde"], "Topplederkurs i geopolitisk risikohåndtering", "–", "–", "Ledelse", "Sikkerhet og beredskap › Beredskap og krisehåndtering; Ledelse › Sikkerhets- og beredskapsledelse", "Handler om beredskap, krisehåndtering og risiko.", false, "–", false],
  ["Sikkerhet og beredskap", ["Lagt til ekstra fagområde"], "Sikkerhetsledelse", "Bachelorkurs", "Ledelse; Offentlig sektor", "Ledelse", "Sikkerhet og beredskap › Sikkerhetsledelse og cybersikkerhet; Ledelse › Sikkerhets- og beredskapsledelse", "Handler om sikkerhetsledelse og digital sikkerhet.", false, "–", false],
  ["Sikkerhet og beredskap", ["Lagt til ekstra fagområde", "Fagområde fjernet"], "Sikkerhetsledelse", "Master", "Ledelse; Offentlig sektor; Strategi, innovasjon og bærekraft", "Ledelse", "Sikkerhet og beredskap › Sikkerhetsledelse og cybersikkerhet; Ledelse › Sikkerhets- og beredskapsledelse", "Handler om sikkerhetsledelse og digital sikkerhet.", false, "–", false],
  ["Sikkerhet og beredskap", ["Lagt til ekstra fagområde"], "Digital sikkerhet for ledere", "Masterkurs", "Offentlig sektor; Digitalisering og Analytics", "KI, digitalisering og analytics; Ledelse", "Sikkerhet og beredskap › Sikkerhetsledelse og cybersikkerhet; KI, digitalisering og analytics › Digital transformasjon; Ledelse › Sikkerhets- og beredskapsledelse", "Handler om sikkerhetsledelse og digital sikkerhet.", true, "–", false],
  ["Sikkerhet og beredskap", ["Flyttet til nytt fagområde", "Fagområde fjernet"], "Organisering for det uventede", "Masterkurs", "Offentlig sektor; Organisasjonsutvikling og Human Resource Management", "–", "Sikkerhet og beredskap › Beredskap og krisehåndtering", "Handler om beredskap og krisehåndtering.", false, "–", false],
  ["Sikkerhet og beredskap", ["Flyttet til nytt fagområde", "Fagområde fjernet"], "Sikkerhetsledelse og konflikthåndtering", "Masterkurs", "Offentlig sektor; Organisasjonsutvikling og Human Resource Management", "Ledelse", "Sikkerhet og beredskap › Beredskap og krisehåndtering; Ledelse › Sikkerhets- og beredskapsledelse", "Handler om beredskap, krisehåndtering og risiko.", true, "–", false],
  ["Sikkerhet og beredskap", ["Manglet fagområde"], "Terrorisme og terrorbekjempelse", "Masterkurs", "–", "–", "Sikkerhet og beredskap › Beredskap og krisehåndtering", "Handler om beredskap, krisehåndtering og risiko.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "D-box kurs i systemorientert innovasjon", "–", "Strategi, innovasjon og bærekraft", "Ledelse", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; Ledelse › Generell ledelse og lederutdanning", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Ledelse", ["Manglet fagområde"], "Ocean Industry Leadership 2025", "–", "–", "Strategi, innovasjon og bærekraft", "Ledelse › Strategisk ledelse; Strategi, innovasjon og bærekraft › Strategi", "Bransjekurs for ledere i havnæringen, med strategisk fokus.", false, "Maritim næring", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "Forretningsutvikling og entreprenørskap", "Bachelor", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["1 fagområde prioritert", "Fagområde fjernet"], "Bærekraftig risikostyring", "Bachelorkurs", "Ledelse; Strategi, innovasjon og bærekraft; Organisasjonsutvikling og Human Resource Management", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Bærekraft; Finans, økonomi og regnskap › Bærekraftig finans", "Handler om bærekraft, ESG og rapportering i virksomheter.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["1 fagområde prioritert", "Fagområde fjernet"], "Designdrevet innovasjon", "Bachelorkurs", "Markedsføring, kommunikasjon og kultur; Strategi, innovasjon og bærekraft", "–", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", true],
  ["Strategi, innovasjon og bærekraft", ["1 fagområde prioritert"], "Forretningsmodeller og ESG-risiko", "Bachelorkurs", "Finans, økonomi og styring; Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Bærekraft; Finans, økonomi og regnskap › Bærekraftig finans", "Handler om bærekraft, ESG og rapportering i virksomheter.", false, "Finansnæringen", true],
  ["Ledelse", ["Lagt til ekstra fagområde"], "Executive Master of Management in Energy", "Master", "Strategi, innovasjon og bærekraft; Internasjonal Business", "Strategi, innovasjon og bærekraft", "Ledelse › Strategisk ledelse; Strategi, innovasjon og bærekraft › Strategi", "Lederstudium i energibransjen.", false, "Energi", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "Innovation and Entrepreneurship", "Master", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; Finans, økonomi og regnskap › Bedriftsøkonomi", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Flyttet til nytt fagområde"], "Major in Strategy", "Master", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Strategi; Finans, økonomi og regnskap › Bedriftsøkonomi", "Major i Master in Business, plassert sammen med selve graden og Siviløkonom.", true, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "Bærekraft 2.0: Globale trender, strategiske valg og lederatferd", "Masterkurs", "Strategi, innovasjon og bærekraft", "Ledelse", "Strategi, innovasjon og bærekraft › Bærekraft; Ledelse › Strategisk ledelse", "Handler om bærekraft, ESG og rapportering i virksomheter.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "Grønn vekst og konkurransekraft", "Masterkurs", "Strategi, innovasjon og bærekraft", "–", "Strategi, innovasjon og bærekraft › Bærekraft", "Handler om bærekraft, ESG og rapportering i virksomheter.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["1 fagområde prioritert"], "KI, innovasjon og forretningsmodeller", "Masterkurs", "Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "KI, digitalisering og analytics", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; KI, digitalisering og analytics › KI", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["1 fagområde prioritert"], "Strategisk forretningsutvikling med KI", "Masterkurs", "Strategi, innovasjon og bærekraft; Digitalisering og Analytics", "KI, digitalisering og analytics", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap; KI, digitalisering og analytics › KI", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Ledelse", ["Lagt til ekstra fagområde"], "Strategisk ledelse", "Masterkurs", "Strategi, innovasjon og bærekraft", "Strategi, innovasjon og bærekraft", "Ledelse › Strategisk ledelse; Strategi, innovasjon og bærekraft › Strategi", "Handler om strategi og strategisk ledelse av virksomheter.", false, "–", false],
  ["Strategi, innovasjon og bærekraft", ["Manglet fagområde"], "Vesentlighetsanalyse", "Årsenhet", "–", "Finans, økonomi og regnskap", "Strategi, innovasjon og bærekraft › Bærekraft; Finans, økonomi og regnskap › Regnskap og revisjon", "Handler om bærekraft, ESG og rapportering i virksomheter.", false, "Finansnæringen", false],
  ["Strategi, innovasjon og bærekraft", ["Uendret"], "Strategi, entreprenørskap og innovasjon", "PhD", "Strategi, innovasjon og bærekraft", "–", "Strategi, innovasjon og bærekraft › Innovasjon og entreprenørskap", "Handler om innovasjon, entreprenørskap eller forretningsutvikling.", false, "–", false],
  ["Finans, økonomi og regnskap", ["1 fagområde prioritert", "Fagområde fjernet"], "Logistikk og bærekraftige forsyningskjeder", "Bachelorkurs", "Finans, økonomi og styring; Markedsføring, kommunikasjon og kultur", "Strategi, innovasjon og bærekraft", "Finans, økonomi og regnskap › Logistikk og forsyningskjeder; Strategi, innovasjon og bærekraft › Bærekraft", "Handler om logistikk og forsyningskjeder.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Endret navn på fagområde"], "Logistikkledelse - Supply Chain Management", "Bachelorkurs", "Finans, økonomi og styring", "–", "Finans, økonomi og regnskap › Logistikk og forsyningskjeder", "Handler om logistikk og forsyningskjeder.", false, "–", true],
  ["Finans, økonomi og regnskap", ["Flyttet til nytt fagområde", "Fagområde fjernet"], "Major in Logistics, Operations, and Supply Chain Management", "Master", "Eiendom, varehandel og forretningsjus; Strategi, innovasjon og bærekraft; Organisasjonsutvikling og Human Resource Management", "–", "Finans, økonomi og regnskap › Logistikk og forsyningskjeder", "Major i Master in Business, plassert sammen med selve graden og Siviløkonom.", true, "–", false],
];

/**
 * Strategi er flyttet inn i Ledelse, som nå heter Ledelse og strategi, og resten av det gamle fagområdet heter
 * Innovasjon, bærekraft og logistikk. Radene over er skrevet med de gamle navnene og oversettes her. Kolonnen for gamle
 * fagområder (bi.no i dag) beholder de gamle navnene.
 */
const strategyArea = "Strategi, innovasjon og bærekraft";
const leadershipArea = "Ledelse";
const renamedAreas: Record<string, string> = {
  [leadershipArea]: "Ledelse og strategi",
  [strategyArea]: "Innovasjon, bærekraft og logistikk",
};
/** Strategikurs som er for fagspesifikke til å ligge i Strategisk ledelse. De blir i fagområdene de allerede har. */
const keepOutOfStrategicLeadership = new Set(["Finansiell strategi", "Markedsstrategi - innsikt, posisjonering og vekst"]);
const strategyEntry = `${strategyArea} › Strategi`;
/** Underkategorier som er tatt bort. Kursene beholder de andre plasseringene sine. */
const droppedEntries = new Set(["Finans, økonomi og regnskap › Finansiell kriminalitet og compliance"]);
const strategicLeadershipEntry = `${renamedAreas[leadershipArea]} › Strategisk ledelse`;
const renamedEntries: Record<string, string> = {
  // Logistikk flyttes fra Finans, økonomi og regnskap til Innovasjon, bærekraft og logistikk
  "Finans, økonomi og regnskap › Logistikk og forsyningskjeder": `${renamedAreas[strategyArea]} › Logistikk og forsyningskjeder`,
  "Finans, økonomi og regnskap › Samfunnsøkonomi, økonomisk teori og matematikk": "Finans, økonomi og regnskap › Samfunnsøkonomi og matematikk",
  // Bedriftsøkonomi og økonomistyring er slått sammen
  "Finans, økonomi og regnskap › Bedriftsøkonomi": "Finans, økonomi og regnskap › Bedriftsøkonomi og økonomistyring",
  "Finans, økonomi og regnskap › Økonomistyring": "Finans, økonomi og regnskap › Bedriftsøkonomi og økonomistyring",
  "KI, digitalisering og analytics › Ansvarlig KI og personvern": "KI, digitalisering og analytics › KI-etikk, regulering og personvern",
  // Team-, medarbeider- og endringsledelse er slått sammen
  [`${leadershipArea} › Teamledelse og prestasjon`]: `${renamedAreas[leadershipArea]} › HR-ledelse og endringsledelse`,
  [`${leadershipArea} › Medarbeiderledelse og arbeidsmiljø`]: `${renamedAreas[leadershipArea]} › HR-ledelse og endringsledelse`,
  [`${leadershipArea} › Endringsledelse`]: `${renamedAreas[leadershipArea]} › HR-ledelse og endringsledelse`,
  // Generell ledelse og lederferdigheter er slått sammen
  [`${leadershipArea} › Generell ledelse og lederutdanning`]: `${renamedAreas[leadershipArea]} › Generell ledelse og lederutvikling`,
  [`${leadershipArea} › Lederferdigheter og kommunikasjon`]: `${renamedAreas[leadershipArea]} › Generell ledelse og lederutvikling`,
};

const renameEntry = (entry: string) => {
  if (renamedEntries[entry]) return renamedEntries[entry];
  const [area, sub] = entry.split(" › ");
  return `${renamedAreas[area] ?? area} › ${sub}`;
};

/** Hvilket nytt fagområde et tidligere fagområde tilsvarer (samme innhold, evt. nytt navn). */
const nameEquivalents: Record<string, string> = {
  "Finans, økonomi og styring": "Finans, økonomi og regnskap",
  [leadershipArea]: renamedAreas[leadershipArea],
  "Markedsføring, kommunikasjon og kultur": "Markedsføring, kommunikasjon og kultur",
  "Organisasjonsutvikling og Human Resource Management": "HR og organisasjonsutvikling",
  "Eiendom, varehandel og forretningsjus": "Juss, skatt og eiendom",
  [strategyArea]: renamedAreas[strategyArea],
  "Digitalisering og Analytics": "KI, digitalisering og analytics",
};
/** Tidligere fagområder som nå lever videre som underkategori i et annet fagområde. */
const mergedIntoAreas: Record<string, string> = {
  [strategyArea]: renamedAreas[leadershipArea],
  Prosjektledelse: renamedAreas[leadershipArea],
};

const rows: Row[] = rawRows.map((row): Row => {
  const entries = row[6].split("; ");
  const hasLeadership = entries.some((entry) => entry.startsWith(`${leadershipArea} › `));
  const migrated = entries
    .flatMap((entry) => {
      if (droppedEntries.has(entry)) return [];
      if (entry !== strategyEntry) return [renameEntry(entry)];
      // Strategi blir Strategisk ledelse, men ikke en ekstra gang når kurset allerede ligger i Ledelse og strategi
      return hasLeadership || keepOutOfStrategicLeadership.has(row[2]) ? [] : [strategicLeadershipEntry];
    })
    // Et kurs har bare én plassering i hvert fagområde, så den første beholdes når to underkategorier havner i samme fagområde
    .filter((entry, index, all) => all.findIndex((other) => other.split(" › ")[0] === entry.split(" › ")[0]) === index);
  const main = migrated[0].split(" › ")[0];
  const alternatives = [...new Set(migrated.slice(1).map((entry) => entry.split(" › ")[0]))].filter((area) => area !== main);
  // Statusene gjelder uavhengig av hverandre, så et studie eller kurs har alle som passer
  const previous = row[4].split("; ").filter((area) => area !== "–");
  const keepsMain = previous.some((area) => nameEquivalents[area] === main);
  const newAreas = [main, ...alternatives];
  const carriedOver = (area: string) => newAreas.includes(nameEquivalents[area]) || newAreas.includes(mergedIntoAreas[area]);
  const statuses: Status[] = [];
  if (previous.length === 0) statuses.push("Manglet fagområde");
  else if (!keepsMain) statuses.push("Flyttet til nytt fagområde");
  if (keepsMain && previous.length > 1) statuses.push("1 fagområde prioritert");
  if (keepsMain) statuses.push(previous.includes(main) ? "Uendret" : "Endret navn på fagområde");
  // «Lagt til» gjelder bare ekstra fagområder kurset ikke hadde fra før (selv med nytt navn). Et kurs som manglet fagområde har naturlig nok fått ekstra fagområder, så det teller ikke
  const hadBefore = (area: string) => previous.some((old) => nameEquivalents[old] === area || mergedIntoAreas[old] === area);
  if (previous.length > 0 && alternatives.some((area) => !hadBefore(area))) statuses.push("Lagt til ekstra fagområde");
  // Fagområde fjernet: kurset hadde et fagområde som fortsatt finnes, men har det ikke lenger. Områder som er borte som helhet (Offentlig sektor osv.) gir bare «Flyttet»
  if (previous.some((area) => area in nameEquivalents && !carriedOver(area))) statuses.push("Fagområde fjernet");
  return [main, statuses, row[2], row[3], row[4], alternatives.join("; ") || "–", migrated.join("; "), row[7], row[8], row[9], row[10]];
});

const migratedReasons: Record<string, string> = {};
const reasonEntries = Object.entries(placementReasons).map(([key, reason]) => {
  const split = key.indexOf("|");
  return { title: key.slice(0, split), entry: key.slice(split + 1), reason };
});
for (const { title, entry, reason } of reasonEntries.filter((item) => item.entry !== strategyEntry)) {
  // Begrunnelsene nevner underkategorien ved navn, så et nytt navn følger med i teksten
  const renamed = renameEntry(entry);
  const [oldSub, newSub] = [entry.split(" › ")[1], renamed.split(" › ")[1]];
  migratedReasons[`${title}|${renamed}`] = renamed === entry || !oldSub ? reason : reason.split(oldSub).join(newSub);
}
for (const { title, reason } of reasonEntries.filter((item) => item.entry === strategyEntry)) migratedReasons[`${title}|${strategicLeadershipEntry}`] ??= reason;

const statusStyle: Record<Status, { background: string; text: string }> = {
  Uendret: { background: "var(--bi-neutral-10)", text: "var(--bi-neutral-70)" },
  "Endret navn på fagområde": { background: "var(--bi-neutral-10)", text: "var(--bi-neutral-70)" },
  "1 fagområde prioritert": { background: "var(--bi-primary-5)", text: "var(--bi-primary-80)" },
  "Manglet fagområde": { background: "var(--bi-info-5)", text: "var(--bi-info-80)" },
  "Lagt til ekstra fagområde": { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
  "Flyttet til nytt fagområde": { background: "var(--bi-secondary-10)", text: "var(--bi-secondary-90)" },
  "Fagområde fjernet": { background: "var(--bi-alert-5)", text: "var(--bi-alert-80)" },
};

const statusLines: Record<Status, string[]> = {
  Uendret: ["Uendret"],
  "Endret navn på fagområde": ["Endret navn på", "fagområde"],
  "1 fagområde prioritert": ["Valgt hovedfagområde"],
  "Manglet fagområde": ["Manglet fagområde"],
  "Lagt til ekstra fagområde": ["Lagt til ekstra", "fagområde"],
  "Flyttet til nytt fagområde": ["Flyttet til nytt", "fagområde"],
  "Fagområde fjernet": ["Fagområde fjernet"],
};

const statusLabel = (status: Status) => (status === "1 fagområde prioritert" ? "Valgt hovedfagområde" : status);

function StatusBadge({ status, wide = false, card = false }: { status: Status; wide?: boolean; card?: boolean }) {
  const { background, text } = (card && statusCardStyle[status]) || statusStyle[status];
  const lines = wide ? [statusLabel(status)] : statusLines[status];
  return (
    <Badge
      data-color="neutral"
      size="small"
      style={{
        display: "block",
        width: "fit-content",
        whiteSpace: "nowrap",
        fontWeight: 400,
        padding: "2px 6px",
        lineHeight: 1.3,
        borderRadius: 4,
        border: `1px solid color-mix(in srgb, ${text} 45%, var(--bi-basic-white))`,
        background,
        color: text,
      }}
    >
      {lines.map((line, index) => (
        <span key={line}>
          {index > 0 && <br />}
          {line}
        </span>
      ))}
    </Badge>
  );
}

function AreaWithSubcategory({ area, subcategory, muted = false, lineColor = treeLine, wrap = false }: { area: string; subcategory: string; muted?: boolean; lineColor?: string; wrap?: boolean }) {
  const whiteSpace = wrap ? "normal" : "nowrap";
  return (
    <>
      <div style={{ position: "relative", whiteSpace, fontSize: muted ? "0.875rem" : undefined, color: muted ? "var(--bi-color-neutral-text-secondary)" : undefined }}>
        {!muted && (
          <span aria-label="Hovedfagområde" title="Hovedfagområde" style={{ position: "absolute", left: -12, color: "var(--bi-primary-50)", fontWeight: 700 }}>
            *
          </span>
        )}
        {area}
      </div>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, margin: "2px 0 0 10px", padding: "3px 0" }}>
        <span style={{ position: "absolute", left: 0, top: 0, bottom: "50%", width: 1, background: lineColor }} />
        <span style={{ flex: "0 0 14px", height: 1, background: lineColor }} />
        <span style={{ fontSize: muted ? "0.8125rem" : "0.875rem", color: muted ? "var(--bi-neutral-40)" : undefined, whiteSpace }}>{subcategory}</span>
      </div>
    </>
  );
}

type PillKind = "old" | "removed" | "new" | "same" | "added";

const pillStyles: Record<PillKind, { background: string; border: string; color: string; textDecoration?: string }> = {
  old: { background: "var(--bi-basic-white)", border: "1px dashed var(--bi-neutral-40)", color: "var(--bi-color-neutral-text-secondary)" },
  removed: { background: "var(--bi-alert-5)", border: "1px solid var(--bi-alert-20)", color: "var(--bi-alert-60)", textDecoration: "line-through" },
  new: { background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", color: "var(--bi-color-primary-text-accent)" },
  same: { background: "var(--bi-color-primary-background)", border: "1px solid var(--bi-color-primary-stroke)", color: "var(--bi-color-neutral-text)" },
  added: { background: "var(--bi-success-5)", border: "1px solid var(--bi-success-20)", color: "var(--bi-success-80)" },
};

function AreaPill({ label, kind, count, bold = false, strike = false }: { label: string; kind: PillKind; count?: number; bold?: boolean; strike?: boolean }) {
  const style = pillStyles[kind];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: 4,
        background: style.background,
        border: style.border,
        color: style.color,
        textDecoration: strike ? "line-through" : style.textDecoration,
        lineHeight: 1.35,
        whiteSpace: "pre-line",
        fontWeight: bold ? 700 : undefined,
      }}
    >
      {label}
      {count !== undefined && <span style={{ marginLeft: 8, opacity: 0.75 }}>({count})</span>}
    </span>
  );
}

function ChangeArrow({ equal = false, color = "#475e75" }: { equal?: boolean; color?: string }) {
  if (equal) {
    return <span style={{ display: "block", textAlign: "center", color, fontSize: "1.25rem", lineHeight: 1 }}>=</span>;
  }
  return (
    <svg width="44" height="14" viewBox="0 0 44 14" aria-hidden="true" style={{ display: "block" }}>
      <line x1="0" y1="7" x2="40" y2="7" stroke={color} strokeWidth="1.5" />
      <polyline points="34,1.5 41,7 34,12.5" fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function SplitRow({
  from,
  to,
  color,
}: {
  from: { label: string; kind: PillKind }[];
  to: { label: string; count: number; note: string }[];
  color: string;
}) {
  return (
    <div
      style={{
        gridColumn: "1 / -1",
        display: "grid",
        gridTemplateColumns: "subgrid",
        gridTemplateRows: `repeat(${to.length}, auto)`,
        borderTop: "1px solid var(--bi-color-primary-stroke-subtle)",
        padding: "6px 0",
      }}
    >
      <div
        style={{
          gridColumn: 1,
          // Står på samme rad som den midterste pilen, slik at streken treffer den nøyaktig
          gridRow: Math.floor(to.length / 2) + 1,
          alignSelf: "start",
          padding: "6px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 12,
        }}
      >
        {from.map(({ label, kind }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", alignSelf: "stretch" }}>
            <AreaPill label={label} kind={kind} />
            <span style={{ flex: 1, height: 1.5, background: color, marginRight: -16 }} />
          </div>
        ))}
      </div>
      {to.map(({ label, count, note }, index) => (
        <Fragment key={label}>
          <div style={{ gridColumn: 2, gridRow: index + 1, position: "relative", paddingTop: 14 }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                width: 1.5,
                background: color,
                top: index === 0 ? 21 : 0,
                bottom: index === to.length - 1 ? "calc(100% - 21px)" : 0,
              }}
            />
            <ChangeArrow color={color} />
          </div>
          <div style={{ gridColumn: 3, gridRow: index + 1, padding: "6px 0" }}>
            <AreaPill label={label} kind="new" count={count} />
            <p style={{ margin: "6px 0 0", color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{note}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function ChangeGroup({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: compact ? "210px 44px minmax(0, 1fr)" : "max-content 44px minmax(0, 1fr)",
        columnGap: compact ? 8 : 16,
        margin: "0 0 8px",
      }}
    >
      {children}
    </div>
  );
}

type ChangeRowProps = {
  from: string | null;
  fromKind: PillKind;
  fromLabel?: string;
  to: { label: string; count?: number }[];
  toKind?: PillKind;
  equal?: boolean;
  arrowColor?: string;
  note?: string;
  compact?: boolean;
  bold?: boolean;
};

function ChangeRow({ from, fromKind, fromLabel, to, toKind = "new", equal = false, arrowColor, note, compact = false, bold = false }: ChangeRowProps) {
  return (
    <div
      style={{
        gridColumn: "1 / -1",
        display: "grid",
        gridTemplateColumns: "subgrid",
        alignItems: "start",
        padding: compact ? "6px 0" : "12px 0",
        borderTop: compact ? undefined : "1px solid var(--bi-color-primary-stroke-subtle)",
      }}
    >
      <div>{from === null ? <AreaPill label={fromLabel ?? "Nytt"} kind="added" /> : <AreaPill label={from} kind={fromKind} bold={bold} />}</div>
      <div style={{ paddingTop: compact ? 6 : 10 }}>
        <ChangeArrow equal={equal} color={arrowColor} />
      </div>
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {to.map(({ label, count }) => (
            <AreaPill key={label} label={label} kind={toKind} count={count} bold={bold} />
          ))}
        </div>
        {note && <p style={{ margin: compact ? "3px 0 0" : "6px 0 0", color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{note}</p>}
      </div>
    </div>
  );
}

function TreeNumbers({ main, extra, bold = false }: { main: number; extra: number; bold?: boolean }) {
  return (
    <span style={{ flex: "0 0 70px", display: "flex", gap: 6, fontWeight: bold ? 700 : 400 }}>
      <span style={{ flex: "0 0 24px", textAlign: "right" }}>{main}</span>
      <span style={{ flex: "0 0 40px", color: treeColors.extraText }}>{extra > 0 ? `+${extra}` : ""}</span>
    </span>
  );
}

const statusOrder: Status[] = [
  "Flyttet til nytt fagområde",
  "Manglet fagområde",
  "1 fagområde prioritert",
  "Endret navn på fagområde",
  "Uendret",
  "Lagt til ekstra fagområde",
  "Fagområde fjernet",
];

// Kun statuskortet: Uendret og Endret navn får hver sin gråtone, og diagrammet bruker sterkere farger
const statusCardStyle: Partial<Record<Status, { background: string; text: string }>> = {
  Uendret: { background: "#f1f4f7", text: "#6b7f95" },
  "Endret navn på fagområde": { background: "#d5dde4", text: "#2c3e50" },
};

const statusPieStrong: Record<Status, string> = {
  "Lagt til ekstra fagområde": "#3f9b5a",
  "Flyttet til nytt fagområde": "#e3ad1c",
  "Manglet fagområde": "#8a5cd0",
  "1 fagområde prioritert": "#2f6fd6",
  "Endret navn på fagområde": "#5f7490",
  Uendret: "#c3ccd6",
  "Fagområde fjernet": "#d8493d",
};

function StatusOverview({ rows: list }: { rows: Row[] }) {
  const total = list.length;
  // Statuser som hører sammen vises i samme søyle, med en boks per status til venstre. Statusene i en søyle overlapper ikke,
  // så søylen og resten til høyre utgjør alle studiene og kursene
  const groups: { statuses: Status[]; rest: string }[] = [
    { statuses: ["Uendret", "Endret navn på fagområde"], rest: "beholder ikke hovedfagområdet" },
    { statuses: ["1 fagområde prioritert"], rest: "velger ikke hovedfagområde blant flere" },
    { statuses: ["Manglet fagområde", "Lagt til ekstra fagområde"], rest: "hadde fagområde før og får ikke ekstra fagområde" },
    { statuses: ["Flyttet til nytt fagområde"], rest: "flyttes ikke til nytt fagområde" },
    { statuses: ["Fagområde fjernet"], rest: "får ikke fjernet fagområde" },
  ];
  const countOf = (status: Status) => list.filter((row) => row[1].includes(status)).length;
  // Avrunder så prosentene alltid summerer til 100
  const percentages = (values: number[]) => {
    const exact = values.map((value) => (value / total) * 100);
    const result = exact.map(Math.floor);
    const order = exact.map((value, index) => ({ index, remainder: value - Math.floor(value) })).sort((a, b) => b.remainder - a.remainder);
    const missing = 100 - result.reduce((sum, value) => sum + value, 0);
    for (let i = 0; i < missing; i++) result[order[i].index] += 1;
    return result;
  };
  const used = new Set<Row>();
  const usedCombinations = new Set<string>();
  const exampleFor = (status: Status) => {
    const candidates = list.filter((row) => row[1].includes(status) && !used.has(row));
    // Foretrekker en kombinasjon av statuser som ikke allerede er vist, så eksemplene ikke blir like
    const fresh = candidates.filter((row) => !usedCombinations.has(row[1].join()));
    const byPattern = new Map<string, { row: Row; count: number }>();
    (fresh.length ? fresh : candidates).forEach((row) => {
      const key = `${row[4]}|${row[0]}|${row[1].join()}`;
      byPattern.set(key, { row: byPattern.get(key)?.row ?? row, count: (byPattern.get(key)?.count ?? 0) + 1 });
    });
    const row = [...byPattern.values()].sort((a, b) => b.count - a.count)[0]?.row;
    if (row) {
      used.add(row);
      usedCombinations.add(row[1].join());
    }
    return row;
  };
  const examples: BeforeAfterExample[] = groups.flatMap((group) => group.statuses).flatMap((status) => {
    const row = exampleFor(status);
    return row ? [{ title: row[2].replace(/\u00ad|\(-\)/g, ""), level: row[3], statuses: row[1] }] : [];
  });
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <p style={{ margin: 0, maxWidth: 820, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Statusene gjelder hver for seg, og et studie eller kurs har alle statusene som passer. Hver søyle viser alle studiene og kursene: statusene i søylen, og resten til høyre.
      </p>
      <div style={{ display: "grid", gap: 14 }}>
        {groups.map(({ statuses, rest }) => {
          const counts = statuses.map(countOf);
          const restCount = total - counts.reduce((sum, value) => sum + value, 0);
          const shares = percentages([...counts, restCount]);
          return (
            <div key={statuses.join()} style={{ display: "grid", gridTemplateColumns: "440px minmax(0, 1fr) 300px", gap: 16, alignItems: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 16px" }}>
                {statuses.map((status, index) => (
                  <span key={status} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <StatusBadge status={status} wide card />
                    <strong>{shares[index]} %</strong>
                  </span>
                ))}
              </div>
              <div
                style={{ display: "flex", height: 28, borderRadius: 14, overflow: "hidden", background: "var(--bi-color-primary-stroke-subtle)" }}
                role="img"
                aria-label={statuses.map((status, index) => `${statusLabel(status)}: ${shares[index]} %`).join(", ")}
              >
                {statuses.map((status, index) => (
                  <div
                    key={status}
                    title={`${statusLabel(status)}: ${shares[index]} %`}
                    style={{
                      width: `${(counts[index] / total) * 100}%`,
                      minWidth: 4,
                      background: statusPieStrong[status],
                      boxShadow: hairline(statusPieStrong[status]),
                      borderRight: "2px solid var(--bi-basic-white)",
                    }}
                  />
                ))}
              </div>
              <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
                <strong style={{ color: "var(--bi-color-neutral-text)" }}>{shares[statuses.length]} %</strong> {rest}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ fontWeight: 700 }}>Eksempel på hver status</div>
      <BeforeAfterExamples examples={examples} showLocations />
    </div>
  );
}

export const cell = { padding: "8px 12px", textAlign: "left", verticalAlign: "top" } as const;

export const headCell = {
  ...cell,
  position: "sticky",
  top: 0,
  zIndex: 1,
  background: "var(--bi-basic-white)",
  boxShadow: "inset 0 -2px 0 var(--bi-color-primary-stroke-accent)",
} as const;

/** De sju majorene i Master in Business er ikke med i tallene i oppsummeringen; selve graden («Business») er med. */
const masterInBusinessMajors = new Set([
  "Major in Accounting and Business Control",
  "Major in Economics",
  "Major in Finance",
  "Major in Leadership, Change and Analytics",
  "Major in Logistics, Operations, and Supply Chain Management",
  "Major in Marketing",
  "Major in Strategy",
]);

const summaryRows = rows.filter((row) => !(row[3] === "Master" && masterInBusinessMajors.has(row[2])));

const areaCount = (area: string) => summaryRows.filter(([a]) => a === area).length;

type TreeCount = { main: number; extra: number };

const buildTree = (list: Row[]) =>
  [...new Set(rows.map(([area]) => area))]
    .map((area) => {
      const subs = new Map<string, TreeCount>();
      const bump = (name: string, kind: keyof TreeCount) => {
        const current = subs.get(name) ?? { main: 0, extra: 0 };
        current[kind] += 1;
        subs.set(name, current);
      };
      let main = 0;
      let extra = 0;
      for (const row of list) {
        const entries = row[6].split("; ").map((entry) => entry.split(" › "));
        if (row[0] === area) {
          main += 1;
          bump(entries[0][1], "main");
        } else if (row[5].split("; ").includes(area)) {
          extra += 1;
        }
        for (const [entryArea, entrySub] of entries.slice(1)) {
          if (entryArea === area) bump(entrySub, "extra");
        }
      }
      return { area, main, extra, subs: [...subs].sort((x, y) => x[0].localeCompare(y[0], "nb")) };
    })
    .sort((a, b) => a.area.localeCompare(b.area, "nb"));

const areaTree = buildTree(summaryRows);

function originNote(area: string): string {
  const fromPublic = summaryRows.filter((row) => row[0] === area && row[4].split("; ").includes("Offentlig sektor")).length;
  return `${fromPublic} av ${areaCount(area)} studier og kurs kom fra Offentlig sektor.`;
}

/** Antall studier og kurs som tidligere lå i et fagområde som nå er fjernet. */
const wasIn = (oldArea: string) => summaryRows.filter((row) => row[4].split("; ").includes(oldArea)).length;

// Tre fargeroller: fagområde (kategorisk, areaColors), før/nå/ekstra (sammenligning) og relaterte kategorier i ett diagram (blå rampe, pieColors).
const areaColors: Record<string, string> = {
  "Finans, økonomi og regnskap": "#042f5b",
  "Ledelse og strategi": "#6929c4",
  "Innovasjon, bærekraft og logistikk": "#198038",
  "KI, digitalisering og analytics": "#1192e8",
  "Markedsføring, kommunikasjon og kultur": "#ee538b",
  "HR og organisasjonsutvikling": "#ff832b",
  "Helse, skole og barnehage": "#08bdba",
  "Sikkerhet og beredskap": "#a2191f",
  "Juss, skatt og eiendom": "#90a3b7",
};

const areaColor = (area: string) => areaColors[area] ?? "#c8d1db";

const lightFills = new Set(["#d5dde4", "#e4e8ed", "#c8d1db", "#c5d9f7", "var(--bi-primary-10)", "var(--bi-neutral-15)"]);
const hairline = (fill: string) => (lightFills.has(fill) ? "inset 0 0 0 1px rgba(0,0,0,0.06)" : undefined);

const industryGroups = [...new Set(summaryRows.map((row) => row[9]).filter((industry) => industry !== "–"))]
  .map((industry) => ({ industry, list: summaryRows.filter((row) => row[9] === industry) }))
  .sort((a, b) => b.list.length - a.list.length);

/** Studier der bi.no oppgir heltid som eneste studieform (studieform mangler for noen studier). */
const fullTimeStudies = new Set([
  "Bachelor|Bachelor of Data Science for Business",
  "Bachelor|Business Administration",
  "Bachelor|Digital Business",
  "Bachelor|Digital kommunikasjon og markedsføring",
  "Bachelor|Eiendomsmegling, jus og økonomi",
  "Bachelor|Finans",
  "Bachelor|Forretningsjus og økonomi",
  "Bachelor|Forretningsutvikling og entreprenørskap",
  "Bachelor|International Management",
  "Bachelor|Markedsføringsledelse",
  "Bachelor|Organisasjonspsykologi, HR og ledelse",
  "Bachelor|Rettsvitenskap",
  "Bachelor|Økonomi og administrasjon",
  "Master|BI–Luiss Joint Master in Marketing",
  "Master|Business",
  "Master|Business Analytics",
  "Master|Business Communication",
  "Master|Bærekraft og finans",
  "Master|Data Science for Business",
  "Master|Finans",
  "Master|Forretningsjus og økonomi",
  "Master|Innovation and Entrepreneurship",
  "Master|Leadership and Organisational Psychology",
  "Master|Major in Accounting and Business Control",
  "Master|Major in Economics",
  "Master|Major in Finance",
  "Master|Major in Leadership, Change and Analytics",
  "Master|Major in Logistics, Operations, and Supply Chain Management",
  "Master|Major in Marketing",
  "Master|Major in Strategy",
  "Master|Quantitative Finance",
  "Master|Regnskap og revisjon",
  "Master|Regnskap og revisjon +1-modellen",
  "Master|Rettsvitenskap",
  "Master|Strategic Marketing Management",

]);

const isFullTime = ([, , title, level]: Row) => fullTimeStudies.has(`${level}|${title}`);

/** Foreslåtte nye titler for studier og kurs der tittelen ikke viser hvorfor de ligger i fagområdet. Nøkkel: «nivå|tittel». */
const suggestedTitles: Record<string, string> = {
  "Masterkurs|Juss for ledere": "Juss for ledere i skole og barnehage",
  "Masterkurs|Ledelse av utviklings- og endringsarbeid": "Ledelse av utviklings- og endringsarbeid i skole og barnehage",
  "Masterkurs|Ledelse av tjenesteutvikling": "Ledelse av tjenesteutvikling i helse og omsorg",
  "Bachelorkurs|Consulting - Verktøy og teknikker": "Strategi og consulting: verktøy og teknikker",
  "Masterkurs|Consulting": "Consulting: endring og organisasjonsutvikling",
  "Kurs uten studiepoeng|Rådgivning og risiko": "Finansiell rådgivning og risiko",
  "Kurs uten studiepoeng|Regelverk og risikoer": "Regelverk og compliance-risiko",
  "Kurs uten studiepoeng|Rettslige rammebetingelser": "Rettslige rammebetingelser: compliance og bærekraft",
  "Kurs uten studiepoeng|Risikobasert tilnærming": "Risikobasert tilnærming til compliance",
  "Årsenhet|Utvalgte praktiske problemstillinger": "Compliance: utvalgte praktiske problemstillinger",
  "Bachelorkurs|Matematisk analyse": "Matematisk analyse for økonomer",
  "Bachelorkurs|Kvalitativ metode: Dypere innsikt": "Kvalitativ metode for markedsinnsikt",
  "Bachelorkurs|Metode og innsikt": "Metode og kundeinnsikt",
  "Bachelorkurs|Forhandling og forhandlingsteknikk": "Forhandling og forhandlingsteknikk for ledere",
  "Bachelorkurs|Prestasjonsstyring": "Prestasjonsstyring: budsjett og økonomisk oppfølging",
  "Bachelor|International Management": "International Management: kultur og internasjonal business",
  "Bachelor|Summer School at BI": "Summer School at BI: internasjonal business og kultur",
  "Masterkurs|Organisering for det uventede": "Organisering for det uventede: beredskap og krisehåndtering",
  "Årsenhet|Vesentlighetsanalyse": "Vesentlighetsanalyse for bærekraftsrapportering",
  "–|Qualifying Year at American College of Norway": "Qualifying Year at American College of Norway: Business Administration",
};

const suggestedTitle = ([, , title, level]: Row) => suggestedTitles[`${level}|${title.replace(/\u00ad|\(-\)/g, "")}`];

function SuggestedTitle({ row }: { row: Row }) {
  const suggestion = suggestedTitle(row);
  if (!suggestion) return null;
  return (
    <div style={{ marginTop: 6, fontSize: "0.8125rem", color: "var(--bi-color-neutral-text-secondary)" }}>
      Foreslått ny tittel: <strong style={{ color: "var(--bi-color-primary-text-accent)" }}>{suggestion}</strong>
    </div>
  );
}

const levelGroups = [
  { key: "Bachelor", label: "Bachelorstudier, heltid", filter: (row: Row) => row[3] === "Bachelor" && isFullTime(row) },
  { key: "Master", label: "Masterstudier, heltid", filter: (row: Row) => row[3] === "Master" && isFullTime(row) },
  {
    key: "Bachelorkurs",
    label: "Bachelorkurs",
    filter: (row: Row) => row[3] === "Bachelorkurs",
  },
  {
    key: "Masterkurs",
    label: "Masterkurs",
    filter: (row: Row) => row[3] === "Masterkurs",
  },
  { key: "Heltid", label: "Heltid", filter: (row: Row) => (row[3] === "Bachelor" || row[3] === "Master") && isFullTime(row) },
  { key: "Deltid", label: "Deltid", filter: (row: Row) => row[3] === "Bachelorkurs" || row[3] === "Masterkurs" },
  { key: "NettAlle", label: "Alle nettstudier", filter: (row: Row) => row[10] },
];

const levelTrees = levelGroups.map(({ key, label, filter }) => {
  const list = summaryRows.filter(filter);
  return { key, label, list, count: list.length, tree: buildTree(list) };
});


const overlapOrder = [
  "Helse, skole og barnehage",
  "Ledelse og strategi",
  "HR og organisasjonsutvikling",
  "Sikkerhet og beredskap",
  "Markedsføring, kommunikasjon og kultur",
  "KI, digitalisering og analytics",
  "Juss, skatt og eiendom",
  "Finans, økonomi og regnskap",
  "Innovasjon, bærekraft og logistikk",
];

const areaShortName: Record<string, string> = {
  "Helse, skole og barnehage": "Helse, skole og barnehage",
  "Ledelse og strategi": "Ledelse og strategi",
  "HR og organisasjonsutvikling": "HR og organisasjonsutvikling",
  "Sikkerhet og beredskap": "Sikkerhet og beredskap",
  "Markedsføring, kommunikasjon og kultur": "Markedsføring, kommunikasjon og kultur",
  "KI, digitalisering og analytics": "KI, digitalisering og analytics",
  "Juss, skatt og eiendom": "Juss, skatt og eiendom",
  "Finans, økonomi og regnskap": "Finans, økonomi og regnskap",
  "Innovasjon, bærekraft og logistikk": "Innovasjon, bærekraft og logistikk",
};

/** Deler et langt navn i linjer til SVG-tekst, helst ved komma eller «og». */
const wrapLabel = (text: string, max = 24): string[] => {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
};

const oldAreaCatalog: Record<string, { kind: PillKind; to?: string; note: string }> = {
  "Finans, økonomi og styring": { kind: "old", to: "Finans, økonomi og regnskap", note: "Nytt navn" },
  Ledelse: { kind: "old", to: "Ledelse og strategi", note: "Nytt navn" },
  "Organisasjonsutvikling og Human Resource Management": { kind: "old", to: "HR og organisasjonsutvikling", note: "Nytt navn" },
  "Strategi, innovasjon og bærekraft": { kind: "old", to: "Innovasjon, bærekraft og logistikk", note: "Nytt navn, Strategi er flyttet til Ledelse og strategi" },
  "Markedsføring, kommunikasjon og kultur": { kind: "same", to: "Markedsføring, kommunikasjon og kultur", note: "Beholdt" },
  "Digitalisering og Analytics": { kind: "old", to: "KI, digitalisering og analytics", note: "Nytt navn" },
  "Offentlig sektor": { kind: "removed", note: "Delt opp" },
  "Eiendom, varehandel og forretningsjus": { kind: "old", to: "Juss, skatt og eiendom", note: "Nytt navn" },
  "Internasjonal Business": { kind: "removed", note: "Fjernet" },
  Prosjektledelse: { kind: "removed", note: "Nå underkategori i Ledelse og strategi" },
};
const noOldArea = "Manglet fagområde";

/** Gammel fordeling (bi.no i dag) mot ny fordeling, basert på studiene og kursene i oppsummeringen. */
const beforeAfter = (() => {
  const before = new Map<string, { count: number; multi: number; destinations: Map<string, number> }>();
  const after = new Map<string, { count: number; origins: Map<string, { count: number; weight: number }> }>();
  const extras = new Map<string, Map<string, number>>();
  const subs = new Map<string, Map<string, { main: number; extra: number }>>();
  let withSeveral = 0;
  let withoutArea = 0;
  for (const row of summaryRows) {
    const area = row[0];
    const previous = row[4].split("; ").filter((p) => p !== "–");
    const keys = previous.length ? previous : [noOldArea];
    if (previous.length > 1) withSeveral++;
    if (!previous.length) withoutArea++;
    const target = after.get(area) ?? { count: 0, origins: new Map<string, { count: number; weight: number }>() };
    target.count++;
    for (const key of keys) {
      const origin = target.origins.get(key) ?? { count: 0, weight: 0 };
      origin.count++;
      origin.weight += 1 / keys.length;
      target.origins.set(key, origin);
      const entry = before.get(key) ?? { count: 0, multi: 0, destinations: new Map<string, number>() };
      entry.count++;
      if (previous.length > 1) entry.multi++;
      entry.destinations.set(area, (entry.destinations.get(area) ?? 0) + 1);
      before.set(key, entry);
    }
    after.set(area, target);
    row[6].split("; ").forEach((entry, entryIndex) => {
      const [entryArea, entrySub] = entry.split(" › ");
      const areaSubs = subs.get(entryArea) ?? new Map<string, { main: number; extra: number }>();
      const subEntry = areaSubs.get(entrySub) ?? { main: 0, extra: 0 };
      if (entryIndex === 0) subEntry.main++;
      else subEntry.extra++;
      areaSubs.set(entrySub, subEntry);
      subs.set(entryArea, areaSubs);
    });
    for (const entry of row[6].split("; ").slice(1)) {
      const extraArea = entry.split(" › ")[0];
      if (extraArea === area) continue;
      const fromMain = extras.get(extraArea) ?? new Map<string, number>();
      fromMain.set(area, (fromMain.get(area) ?? 0) + 1);
      extras.set(extraArea, fromMain);
    }
  }
  const pairCount = (oldArea: string, newArea: string) => before.get(oldArea)?.destinations.get(newArea) ?? 0;
  return { before, after, extras, subs, withSeveral, withoutArea, pairCount };
})();

const treeColors = {
  mainArea: "#0b4db4",
  extraArea: "#9ec0f1",
  mainSub: "#6196f4",
  extraSub: "#c5d9f7",
  extraText: "#0b49a1",
};

const treeLine = "#d5dde4";

export type TocItem = { id: string; label: string; gap?: boolean; section?: string; area?: string };

const tocAreas = [...new Set(rows.map(([area]) => area))].sort((a, b) => a.localeCompare(b, "nb"));
const areaAnchor = (area: string) => `fagomrade-${area.toLowerCase().replace(/[^a-z0-9æøå]+/g, "-")}`;

const summaryToc: TocItem[] = [
  { id: "soketest", label: "Fagområdequiz" },
  { id: "tilbakemelding", label: "Tilbakemelding" },
  { id: "utfordringer", label: "Utfordringer", section: "Innsikt" },
  { id: "hva-gjores", label: "Hva bør gjøres?" },
  { id: "hvorfor", label: "Hvorfor bør dette gjøres?" },
  { id: "oversikt-endringer", label: "Hvordan ser dette ut?" },
  ...tocAreas.map((area, index) => ({ id: areaAnchor(area), label: area, area, section: index === 0 ? "Forslag til nye fagområder" : undefined })),
];

export function SummaryToc({ items = summaryToc }: { items?: TocItem[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const update = () => {
      let current = items[0].id;
      for (const { id } of items) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 120) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return (
    <nav
      aria-label="Innhold"
      style={{ position: "sticky", top: 16, flex: "0 0 200px", maxHeight: "calc(100vh - 32px)", overflowY: "auto", paddingTop: 8 }}
    >
      {items.map(({ id, label, gap, section, area }) => (
        <Fragment key={id}>
          {section && (
            <div style={{ margin: "16px 0 8px 13px", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--bi-color-neutral-text-secondary)" }}>
              {section}
            </div>
          )}
        <a
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
          onClick={(event) => {
            event.preventDefault();
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", `#${id}`);
          }}
          style={{
            display: area ? "flex" : "block",
            alignItems: "flex-start",
            gap: 8,
            marginTop: gap ? 16 : 0,
            padding: "5px 10px",
            borderLeft: `3px solid ${active === id ? "var(--bi-color-primary-stroke-accent)" : "var(--bi-color-primary-stroke-subtle)"}`,
            color: active === id ? "var(--bi-primary-50)" : "var(--bi-color-neutral-text-secondary)",
            fontWeight: active === id ? 700 : 400,
            textDecoration: "none",
            fontSize: "0.875rem",
            lineHeight: 1.35,
          }}
        >
          {area && (
            <span style={{ display: "flex", marginTop: "0.275em" }}>
              <AreaIcon area={area} />
            </span>
          )}
          <span>{label}</span>
        </a>
        </Fragment>
      ))}
    </nav>
  );
}

export const summaryHeading = {
  scrollMarginTop: 16,
  margin: "40px 0 12px",
  padding: "2px 0 2px 12px",
  borderLeft: "4px solid var(--bi-color-primary-stroke-accent)",
  fontFamily: "var(--bi-font-family-brand)",
  fontSize: "1.25rem",
  lineHeight: 1.3,
  color: "var(--bi-color-neutral-text)",
} as const;
export const summaryBox = { background: "var(--bi-color-primary-background)", borderRadius: "var(--bi-radius-xl)", padding: 24, margin: "24px 0 0" } as const;
export const summaryPartHeading = {
  scrollMarginTop: 16,
  margin: "0 0 12px",
  fontFamily: "var(--bi-font-family-brand)",
  fontSize: "1.875rem",
  lineHeight: 1.2,
  color: "var(--bi-color-primary-text)",
} as const;
/** En forenklet fortelling i PPT-visningen: trinnene vises ett om gangen med stor tekst, og et klikk på lysbildet viser detaljene (innholdet). */
export type Slide = { title: string; content: React.ReactNode };

/** Karuseller i Innsikt melder inn slidene sine her, så PPT-visningen kan vise alle som lysbilder i rekkefølgen under. */
const insightDecks = new Map<string, { title: string; slides: Slide[] }>();
const insightListeners = new Set<() => void>();
const insightOrder = ["utfordringer", "hva-gjores", "hvorfor", "oversikt-endringer"];

/** Hvor mye innholdet er skalert i PPT-visningen. Verktøytips og målinger må dele på denne for å havne riktig. */
export const StageScaleContext = createContext(1);
/** Sant når innholdet tegnes som lysbilde, så det kan velge et oppsett uten knapper. */
export const PresentationContext = createContext(false);

/** Et lysbilde med egen animasjon (for eksempel en karusell) styrer selv hva hvert trykk gjør, i stedet for at bokser og bilder kommer frem. */
type PptSteps = { count: number; set: (step: number) => void };
const PptStepsContext = createContext<((steps: PptSteps | null) => void) | null>(null);

/** Hvilket trinn lysbildet står på i PPT-visningen, fra 0 til count − 1. Utenfor PPT-visningen, og når lysbildet måles, er det siste trinnet. */
export function usePptStep(count: number) {
  const register = useContext(PptStepsContext);
  const [step, setStep] = useState(0);
  useLayoutEffect(() => {
    if (!register) return;
    register({ count, set: setStep });
    return () => register(null);
  }, [register, count]);
  return register ? Math.min(step, count - 1) : count - 1;
}


/** BIs PowerPoint-mal (16:9, 1920 × 1080): lysbildene tegnes i denne størrelsen og skaleres til skjermen. */
const slideStage = { width: 1920, height: 1080 };
const slideGradient = (stops: string) => `linear-gradient(340deg, ${stops})`;
const slideBackground = {
  cover: slideGradient("#002341 7%, #032D59 43%, #063671 72%, #0B49A1 100%"),
  section: slideGradient("#002341 8%, #032D59 43%, #063671 66%, #0B49A1 100%"),
};
const shapeTone = {
  dark: "linear-gradient(135deg, #02264b, #05326a)",
  mid: "linear-gradient(135deg, #03294f, #0a3f86)",
  light: "linear-gradient(135deg, #052f64, #08408a)",
  vertical: "linear-gradient(180deg, #02264b, #0b49a1)",
  horizontal: "linear-gradient(90deg, #02264b, #0b49a1)",
  circle: "rgba(2, 30, 62, 0.55)",
};
const shape = (left: number, top: number, width: number, height: number, background: string, extra?: React.CSSProperties): React.ReactElement => (
  <div aria-hidden="true" style={{ position: "absolute", left, top, width, height, background, ...extra }} />
);
/** Formene fra PowerPoint-malen, tegnet bak innholdet (mål i 1920 × 1080). */
const coverShapes = (
  <>
    {shape(108, 0, 844, 733, shapeTone.mid, { borderBottomRightRadius: 415 })}
    {shape(108, 895, 844, 185, shapeTone.horizontal)}
  </>
);
const sectionShapes = (
  <>
    {shape(551, 0, 336, 299, shapeTone.dark)}
    {shape(970, 0, 333, 299, shapeTone.mid, { borderBottomRightRadius: 190 })}
    {shape(1387, 0, 334, 299, shapeTone.light)}
    {shape(1430, 8, 248, 248, shapeTone.circle, { borderRadius: "50%" })}
    {shape(970, 388, 333, 504, shapeTone.light)}
    {shape(1011, 602, 250, 250, shapeTone.circle, { borderRadius: "50%" })}
    {shape(1387, 388, 334, 692, shapeTone.vertical)}
    {shape(1807, 388, 113, 504, shapeTone.light)}
    {shape(970, 981, 320, 99, shapeTone.light, { borderTopRightRadius: 99 })}
  </>
);
const slideContentWidth = 1200;
const slideContentRegion = { left: 111, top: 247, width: 1698, height: 753 };
const slideContentBottom = slideContentRegion.top + slideContentRegion.height;
/** Fast skala for innholdet, så teksten alltid er lesbar. Er innholdet for høyt, deles lysbildet i flere sider i stedet for å skaleres ned. */
const pptScale = slideContentRegion.width / slideContentWidth;
const pptPageHeight = slideContentRegion.height / pptScale;

type PageRange = { start: number; end: number };

/** CSS for innholdet i lysbildene: litt bredere tekstkolonner enn på siden, men tokolonners oppsett holdes samlet i stedet for å strekkes. */
const pptContentCss = `
.ppt-content { font-size: 1.25rem; }
.ppt-content [style*="max-width: 820px"], .ppt-content [style*="max-width: 980px"] { max-width: none !important; }
.ppt-content p { max-width: 1000px; }
.ppt-content [style*="max-width: 520px"] { max-width: 560px !important; }
.ppt-content [style*="flex: 1 1 340px"] { flex: 0 0 560px !important; }
.ppt-content [data-pair-row] { grid-template-columns: minmax(0, 0.55fr) 44px minmax(0, 1.45fr) !important; }
.ppt-content [data-pair-row] > span:first-child { justify-self: end !important; }
.ppt-content [style*="font-size: 0.6875rem"] { font-size: 0.8125rem !important; }
.ppt-content [style*="font-size: 0.75rem"] { font-size: 1rem !important; }
.ppt-content [style*="font-size: 0.8125rem"] { font-size: 1.0625rem !important; }
.ppt-content [style*="font-size: 0.875rem"] { font-size: 1.125rem !important; }
.ppt-content [style*="font-size: 0.9375rem"] { font-size: 1.25rem !important; }
.ppt-content [style*="font-size: 1rem"] { font-size: 1.25rem !important; }
.ppt-content [style*="font-size: 1.0625rem"] { font-size: 1.375rem !important; }
.ppt-content [style*="font-size: 1.125rem"] { font-size: 1.4375rem !important; }
.ppt-content :is([style*="color: var(--bi-color-neutral-text-secondary)"], [style*="color: var(--bi-color-primary-text-secondary)"])[style*="font-size: 0.9375rem"] { font-size: 1.25rem !important; line-height: 1.5 !important; color: var(--bi-color-primary-text) !important; }
.ppt-content p[data-ppt-lead] { display: none !important; }
.ppt-content [data-ppt-hide] { display: none !important; }
.ppt-content thead[data-ppt-only] { display: table-header-group !important; }
.ppt-content .bi-badge[data-size="small"] { font-size: 0.9375rem; }
.ppt-content :is(:has(> img), :has(> div > img), :has(> div > div > img))[style*="border: 1px solid var(--bi-color-primary-stroke"] { border-color: transparent !important; }
.ppt-content :is(:has(> img), :has(> div > img))[style*="padding: 12px"] { padding: 0 !important; background: transparent !important; }
.ppt-content div:has(> [data-ppt-lead]):not(:has(> :not([data-ppt-lead]))) { display: none !important; }
`;

/** Kontrollene i PPT-visningen: fader inn og sklir fra høyre mot venstre ved start, og knappene får en hvit 20 % bakgrunn ved hover. */
const pptControlsCss = `
@keyframes ppt-controls-in { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
.ppt-controls { animation: ppt-controls-in 350ms ease-out both; }
.ppt-control { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 36px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; color: #fff; font: inherit; font-size: 1rem; cursor: pointer; transition: background 150ms ease; }
.ppt-control[data-icon] { width: 36px; padding: 0; font-size: 1.25rem; }
.ppt-control:hover:not(:disabled) { background: rgba(255, 255, 255, 0.2); }
.ppt-control:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
.ppt-control:disabled { opacity: 0.4; cursor: default; }
`;

/** Finner hvor et høyt lysbilde kan deles: går ned i elementer som er stablet loddrett, og deler mellom dem. Sidene fordeles jevnt. */
function paginateSlide(root: HTMLElement): PageRange[] {
  const origin = root.getBoundingClientRect().top;
  const total = root.getBoundingClientRect().height;
  const atoms: { top: number; bottom: number }[] = [];
  const rect = (element: Element) => {
    const box = element.getBoundingClientRect();
    return { top: box.top - origin, bottom: box.bottom - origin };
  };
  const visibleKids = (element: Element) =>
    [...element.children].filter((kid) => kid.tagName !== "STYLE" && kid.getBoundingClientRect().height > 0 && getComputedStyle(kid).position !== "absolute");
  const collect = (element: Element) => {
    const kids = visibleKids(element);
    const own = rect(element);
    if (kids.length === 1 && own.bottom - own.top > pptPageHeight) {
      collect(kids[0]);
      return;
    }
    const stacked = kids.length >= 2 && kids.every((kid, index) => index === 0 || kid.getBoundingClientRect().top >= kids[index - 1].getBoundingClientRect().bottom - 2);
    if (stacked) {
      for (const kid of kids) {
        const box = rect(kid);
        if (box.bottom - box.top > pptPageHeight) collect(kid);
        else atoms.push(box);
      }
      return;
    }
    atoms.push(own);
  };
  collect(root);
  atoms.sort((a, b) => a.top - b.top);
  // Litt for høye lysbilder krymper heller enn å deles, så bildene og forklaringene står sammen på én side.
  if (total <= pptPageHeight * 1.45 || atoms.length < 2) return [{ start: 0, end: total }];
  const group = (limit: number) => {
    const pages: { from: number; to: number }[] = [];
    let from = 0;
    atoms.forEach((atom, index) => {
      if (index > from && atom.bottom - atoms[from].top > limit) {
        pages.push({ from, to: index - 1 });
        from = index;
      }
    });
    pages.push({ from, to: atoms.length - 1 });
    return pages;
  };
  const needed = group(pptPageHeight).length;
  let pages = group(pptPageHeight);
  for (let limit = Math.max(total / needed, 1); limit < pptPageHeight; limit += 6) {
    const candidate = group(limit);
    if (candidate.length <= needed) {
      pages = candidate;
      break;
    }
  }
  // En side med bare en innledningslinje slås sammen med siden etter, så teksten står sammen med bildet den forklarer.
  for (let index = 0; index < pages.length - 1; index++) {
    const page = pages[index];
    if (atoms[page.to].bottom - atoms[page.from].top < pptPageHeight * 0.2) {
      pages.splice(index, 2, { from: page.from, to: pages[index + 1].to });
      index--;
    }
  }
  return pages.map((page, index) => ({
    start: index === 0 ? 0 : atoms[page.from].top,
    end: index === pages.length - 1 ? total : atoms[page.to].bottom,
  }));
}

/** Skjult måling av alle lysbildene i samme bredde som visningen, så vi vet hvor mange sider hvert lysbilde trenger. */
function SlideMeasurer({ slides, onMeasured }: { slides: { content: React.ReactNode }[]; onMeasured: (pages: PageRange[][]) => void }) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const last = useRef("");
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const pages = refs.current.slice(0, slides.length).map((element) => (element ? paginateSlide(element) : [{ start: 0, end: 0 }]));
      const key = JSON.stringify(pages.map((list) => list.map((page) => [Math.round(page.start), Math.round(page.end)])));
      if (key !== last.current) {
        last.current = key;
        onMeasured(pages);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    refs.current.slice(0, slides.length).forEach((element) => element && observer.observe(element));
    document.fonts?.ready.then(schedule);
    schedule();
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [slides.length, onMeasured]);
  return (
    <StageScaleContext.Provider value={1}>
      <PresentationContext.Provider value={true}>
      <style>{pptContentCss}</style>
      <div aria-hidden="true" inert style={{ position: "fixed", left: 0, top: 0, width: slideContentWidth, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className="ppt-content"
            data-ppt-root
            ref={(element) => {
              refs.current[index] = element;
            }}
            style={{ position: "absolute", left: 0, top: 0, width: slideContentWidth }}
          >
            {slide.content}
          </div>
        ))}
      </div>
      </PresentationContext.Provider>
    </StageScaleContext.Provider>
  );
}

/** Viser én side av et lysbilde i malens innholdsfelt, med fast skala. */
/** Viser neste eller forrige del av lysbildet. Svarer false når det ikke er flere, så visningen går videre til neste lysbilde. */
type RevealControl = { next: () => boolean; prev: () => boolean };

/** Høyst så mange trykk per lysbilde. Er det flere deler, kommer de i grupper. */
const MAX_REVEALS = 4;

const revealCss = `@keyframes ppt-reveal { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } } .ppt-reveal { animation: ppt-reveal 400ms ease-out both; }
@media (prefers-reduced-motion: reduce) { .ppt-reveal { animation: none; } }`;

/**
 * Delene av lysbildet som kommer frem ett trykk om gangen. Har lysbildet flere bilder, vises det første bildet med markeringene sine med en gang,
 * og hvert neste bilde kommer på et eget trykk sammen med sine markeringer og forklaringene etter det. Uten bilder kommer boksene med
 * forklaringer frem etter hvert, men den første vises med en gang. Tekst, tabeller og diagrammer vises alltid.
 */
function revealUnits(root: HTMLElement, range: PageRange | undefined): HTMLElement[][] {
  const rootTop = root.getBoundingClientRect().top;
  const ratio = root.getBoundingClientRect().height / (root.offsetHeight || 1);
  const topOf = (element: HTMLElement) => (element.getBoundingClientRect().top - rootTop) / ratio;
  const inPage = (element: HTMLElement) => !range || (topOf(element) >= range.start - 1 && topOf(element) < range.end);
  const order = (a: Node, b: Node) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  /** Et bilde er det øverste elementet rundt et skjermbilde som ikke har andre skjermbilder i seg: bildet med markeringene sine. */
  const figures: HTMLElement[] = [];
  /** Bilder som ligger oppå et annet bilde (overganger mellom trinn), hører til bildet under. */
  const flowImages = (element: HTMLElement) => [...element.querySelectorAll<HTMLImageElement>("img")].filter((image) => getComputedStyle(image).position !== "absolute");
  flowImages(root).forEach((image) => {
    if (image.offsetWidth < 150 || image.closest("table, [data-ppt-static]")) return;
    let figure: HTMLElement = image;
    while (figure.parentElement && figure.parentElement !== root && flowImages(figure.parentElement).length === 1) figure = figure.parentElement;
    if (!figures.includes(figure)) figures.push(figure);
  });
  const pageFigures = figures.filter(inPage).sort(order);
  const painted = (element: HTMLElement) => {
    const style = getComputedStyle(element);
    return (style.backgroundColor !== "rgba(0, 0, 0, 0)" && style.backgroundColor !== "transparent") || parseFloat(style.borderTopWidth) > 0;
  };
  /** Ligger boksen inne i en annen ramme, er den en del av en skisse eller et diagram, og vises med det. */
  const framed = (element: HTMLElement) => {
    for (let parent = element.parentElement; parent && parent !== root; parent = parent.parentElement) if (painted(parent)) return true;
    return false;
  };
  const boxes = [...root.querySelectorAll<HTMLElement>("*")].filter((element) => {
    if (element.offsetWidth === 0 || element.closest("svg, table, [data-ppt-static]") || figures.some((figure) => figure.contains(element) || element.contains(figure))) return false;
    const style = getComputedStyle(element);
    if (style.position === "absolute" || style.display.startsWith("inline")) return false;
    if (!painted(element) || framed(element) || !(element.textContent ?? "").trim()) return false;
    const height = element.offsetHeight;
    return height >= 30 && height < pptPageHeight * 0.45 && inPage(element);
  });
  const outerBoxes = boxes.filter((element) => !boxes.some((other) => other !== element && other.contains(element))).sort(order);
  if (pageFigures.length > 1) {
    // Hvert bilde etter det første er ett trykk. Bokser etter et bilde kommer sammen med det.
    const units: HTMLElement[][] = pageFigures.slice(1).map((figure) => [figure]);
    outerBoxes.forEach((element) => {
      const index = pageFigures.filter((figure) => order(figure, element) < 0).length - 2;
      if (index >= 0) units[index].push(element);
    });
    if (units.length <= MAX_REVEALS) return units;
    // Mange små bilder (for eksempel et rutenett av skjermbilder) kommer i noen få grupper i stedet for ett og ett.
    return Array.from({ length: MAX_REVEALS }, (_, index) => units.slice(Math.round((index * units.length) / MAX_REVEALS), Math.round(((index + 1) * units.length) / MAX_REVEALS)).flat());
  }
  if (pageFigures.length === 1) {
    // Ett bilde: det og alt før det vises med en gang, forklaringene etter bildet kommer på ett trykk.
    const after = outerBoxes.filter((element) => order(pageFigures[0], element) < 0);
    return after.length ? [after] : [];
  }
  const rest = outerBoxes.slice(1);
  const groups = Math.min(MAX_REVEALS, rest.length);
  return Array.from({ length: groups }, (_, index) => rest.slice(Math.round((index * rest.length) / groups), Math.round(((index + 1) * rest.length) / groups)));
}

function FitSlideContent({ stageScale, range, top: leadTop, fill = false, revealRef, startRevealed = false, onLead, scrollFrom, children }: { stageScale: number; range?: PageRange; top: number; fill?: boolean; revealRef?: React.MutableRefObject<RevealControl | null>; startRevealed?: boolean; onLead?: (lead: string | null) => void; scrollFrom?: PageRange; children: React.ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);
  /** Kommer man fra en annen side av det samme lysbildet, starter innholdet der forrige side sto og ruller dit denne siden starter, så man ser at det er samme tabell eller liste. */
  /** Rullingen kjøres av nettleseren på et eget lag (Web Animations), uavhengig av React, så den ikke hakker når lysbildet måles og tegnes på nytt like etter at det vises. */
  const scrollRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const scrollStart = useRef(scrollFrom);
  useLayoutEffect(() => {
    const from = scrollStart.current;
    const element = scrollRef.current;
    const clip = clipRef.current;
    if (!from || !element || !clip || !range || typeof element.animate !== "function") return;
    const distance = range.start - from.start;
    if (Math.abs(distance) < 1) return;
    const timing = { duration: 750, delay: 120, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "backwards" } as const;
    // Det synlige feltet går fra høyden til forrige side til høyden til denne, så ingenting hopper i starten eller slutten.
    const clipScale = clip.offsetHeight / Math.max(range.end - range.start, 1);
    const animations = [
      element.animate([{ transform: `translateY(${distance}px)` }, { transform: "translateY(0)" }], timing),
      clip.animate([{ height: `${(from.end - from.start) * clipScale}px` }, { height: `${clip.offsetHeight}px` }], timing),
    ];
    return () => animations.forEach((animation) => animation.cancel());
    // Bare når lysbildet vises første gang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** Lysbilder som skal sammenlignes i overgangen (f.eks. samme skjermbilde før og etter), kan låse toppen med data-ppt-top, så innholdet får samme plass og størrelse uansett hvor lang innledningen er. */
  const [fixedTop, setFixedTop] = useState(0);
  useLayoutEffect(() => {
    const marked = innerRef.current?.querySelector<HTMLElement>("[data-ppt-top]");
    setFixedTop(marked ? Number(marked.dataset.pptTop) || 0 : 0);
  });
  const top = Math.max(leadTop, fixedTop);
  const customSteps = useRef<PptSteps | null>(null);
  const registerSteps = useCallback((steps: PptSteps | null) => {
    customSteps.current = steps;
  }, []);
  /** Innledningen vises ikke i innholdet, men ved tittelen, så den alltid står på samme sted. */
  useLayoutEffect(() => {
    onLead?.(innerRef.current?.querySelector("[data-ppt-lead]")?.textContent?.trim() || null);
  }, [onLead]);
  /** Markeringer og forklaringer skjules når lysbildet vises, og kommer frem ett trykk om gangen. Kommer man bakfra, er alt vist. */
  useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!inner || !revealRef) return;
    const custom = customSteps.current;
    if (custom) {
      let step = startRevealed ? custom.count - 1 : 0;
      custom.set(step);
      const move = (delta: number) => {
        if (step + delta < 0 || step + delta >= custom.count) return false;
        step += delta;
        custom.set(step);
        return true;
      };
      revealRef.current = { next: () => move(1), prev: () => move(-1) };
      return () => {
        revealRef.current = null;
      };
    }
    const units = revealUnits(inner, range);
    let shown = startRevealed ? units.length : 0;
    units.forEach((unit, index) => unit.forEach((element) => (element.style.visibility = index < shown ? "" : "hidden")));
    revealRef.current = {
      next: () => {
        if (shown >= units.length) return false;
        units[shown].forEach((element) => {
          element.style.visibility = "";
          element.classList.remove("ppt-reveal");
          void element.offsetWidth;
          element.classList.add("ppt-reveal");
        });
        shown++;
        return true;
      },
      prev: () => {
        if (shown <= 0) return false;
        shown--;
        units[shown].forEach((element) => (element.style.visibility = "hidden"));
        return true;
      },
    };
    return () => {
      revealRef.current = null;
    };
  }, [revealRef, range, startRevealed]);
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const element = innerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setHeight(element.offsetHeight));
    observer.observe(element);
    setHeight(element.offsetHeight);
    return () => observer.disconnect();
  }, []);
  const regionHeight = slideContentBottom - top;
  /** Får lysbildet plass på én side, forstørres det som faktisk vises (bilder, tekst og bokser) til det fyller innholdsfeltet. */
  const [fit, setFit] = useState<{ scale: number; left: number; top: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!fill || !inner || !height) {
      setFit(null);
      return;
    }
    const box = inner.getBoundingClientRect();
    const ratio = box.width / slideContentWidth || 1;
    const bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
    const add = (rect: DOMRect) => {
      if (rect.width < 1 || rect.height < 1) return;
      bounds.left = Math.min(bounds.left, (rect.left - box.left) / ratio);
      bounds.right = Math.max(bounds.right, (rect.right - box.left) / ratio);
      bounds.top = Math.min(bounds.top, (rect.top - box.top) / ratio);
      bounds.bottom = Math.max(bounds.bottom, (rect.bottom - box.top) / ratio);
    };
    inner.querySelectorAll<HTMLElement>("*").forEach((element) => {
      if (element.parentElement?.closest("svg, [data-ppt-carousel]")) return;
      if (element.hasAttribute("data-ppt-carousel")) return add(element.getBoundingClientRect());
      const style = getComputedStyle(element);
      if (style.display === "none") return;
      const painted = (style.backgroundColor !== "rgba(0, 0, 0, 0)" && style.backgroundColor !== "transparent") || parseFloat(style.borderTopWidth) > 0 || parseFloat(style.borderLeftWidth) > 0;
      if (painted || element.matches("img, svg, canvas")) add(element.getBoundingClientRect());
    });
    const walker = document.createTreeWalker(inner, NodeFilter.SHOW_TEXT);
    const textRange = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!(node.textContent ?? "").trim() || node.parentElement?.closest("svg, [data-ppt-carousel]")) continue;
      textRange.selectNodeContents(node);
      add(textRange.getBoundingClientRect());
    }
    if (!Number.isFinite(bounds.left)) {
      setFit(null);
      return;
    }
    const width = bounds.right - bounds.left;
    const contentHeight = bounds.bottom - bounds.top;
    const scale = Math.max(0.9, Math.min(slideContentRegion.width / width, (regionHeight - 12) / contentHeight, 2.4));
    // Venstrejustert mot tittelen, så tekst og bilder alltid starter på samme sted.
    const next = { scale, left: -bounds.left * scale, top: bounds.top, height: contentHeight };
    setFit((previous) => (previous && Math.abs(previous.scale - next.scale) < 0.005 && Math.abs(previous.left - next.left) < 1 && Math.abs(previous.height - next.height) < 1 ? previous : next));
  }, [fill, height, regionHeight]);
  const visible = range ? range.end - range.start : height;
  // Lysbilder over flere sider krymper bare, aldri forstørrer: blir skalaen større enn pptScale, blir innholdet bredere enn innholdsfeltet og kuttes til høyre.
  const scale = fit ? fit.scale : range && visible > pptPageHeight ? Math.min(pptScale, Math.max(0.7, regionHeight / visible)) : pptScale;
  const shift = fit ? fit.top : range ? range.start : 0;
  const shownHeight = fit ? fit.height : visible;
  return (
    <StageScaleContext.Provider value={stageScale * scale}>
      <PresentationContext.Provider value={true}>
      <style>{pptContentCss + revealCss}</style>
      <div className="ppt-content" style={{ position: "absolute", left: slideContentRegion.left, top, width: slideContentRegion.width, height: regionHeight, overflowY: "auto", overflowX: "hidden", display: "flex", flexDirection: "column" }}>
        <div ref={clipRef} style={{ width: slideContentRegion.width, height: shownHeight * scale, flexShrink: 0, margin: range && !fit ? "0 0 auto" : "auto 0", overflow: range && !fit ? "hidden" : undefined }}>
          <div ref={innerRef} data-ppt-root style={{ width: slideContentWidth, transform: `translateX(${fit ? fit.left : 0}px) scale(${scale}) translateY(${-shift}px)`, transformOrigin: "top left" }}>
            <div ref={scrollRef} style={scrollStart.current !== undefined ? { willChange: "transform" } : undefined}>
              <PptStepsContext.Provider value={registerSteps}>{children}</PptStepsContext.Provider>
            </div>
          </div>
        </div>
      </div>
      </PresentationContext.Provider>
    </StageScaleContext.Provider>
  );
}

type SlideFrame =
  | { kind: "cover" }
  | { kind: "section"; number: string; title: string }
  | { kind: "slide"; section: string; title: string; content: React.ReactNode; range?: PageRange; page: number; pages: number };

/** Fullskjermvisning av alle slidene i Innsikt, ett lysbilde om gangen. */
export function InsightPresentation({ order = insightOrder, coverTitle = "Forslag til nye fagområder", label = "PPT-visning av innsikt" }: { order?: string[]; coverTitle?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const [titleHeight, setTitleHeight] = useState(0);
  const [titleWidth, setTitleWidth] = useState(0);
  const [lead, setLead] = useState<string | null>(null);
  /** Hvor innledningen slutter på lysbildet, så innholdet starter under den. */
  const [leadHeight, setLeadHeight] = useState(0);
  const [index, setIndex] = useState(0);
  const [, refresh] = useState(0);
  const [pageMap, setPageMap] = useState<PageRange[][]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const listener = () => refresh((value) => value + 1);
    insightListeners.add(listener);
    return () => {
      insightListeners.delete(listener);
    };
  }, []);
  const allSlides = order.flatMap((id) => insightDecks.get(id)?.slides ?? []);
  let slideCounter = 0;
  const frames: SlideFrame[] = [
    { kind: "cover" },
    ...order.flatMap((id, deckIndex): SlideFrame[] => {
      const deck = insightDecks.get(id);
      if (!deck) return [];
      return [
        { kind: "section", number: String(deckIndex + 1).padStart(2, "0"), title: deck.title },
        ...deck.slides.flatMap((slide): SlideFrame[] => {
          const ranges = pageMap[slideCounter++];
          const pages: Extract<SlideFrame, { kind: "slide" }>[] =
            !ranges || ranges.length === 0
              ? [{ kind: "slide", section: deck.title, title: slide.title, content: slide.content, page: 0, pages: 1 }]
              : ranges.map((range, page) => ({ kind: "slide", section: deck.title, title: slide.title, content: slide.content, range, page, pages: ranges.length }));
          return pages;
        }),
      ];
    }),
  ];
  const count = frames.length;
  const current = Math.min(index, Math.max(count - 1, 0));
  /** Delene av lysbildet som kommer frem ett trykk om gangen, og om lysbildet ble åpnet bakfra, så alt vises med en gang. */
  const revealRef = useRef<RevealControl | null>(null);
  const fromEnd = useRef(false);
  /** Ett trykk framover eller bakover: først trinnene på lysbildet (karuseller og bokser), så neste lysbilde. Tastene og pilknappene gjør det samme. */
  const stepBy = (delta: 1 | -1) => {
    if (delta > 0 ? revealRef.current?.next() : revealRef.current?.prev()) return;
    fromEnd.current = delta < 0;
    setIndex((value) => Math.min(count - 1, Math.max(0, value + delta)));
  };
  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    if (!open) return;
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open]);
  const stageScale = Math.min(viewport.width / slideStage.width, viewport.height / slideStage.height);
  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    /** Fokus må ut av knappen som åpnet visningen, ellers aktiverer Enter og mellomrom knappen på nytt og starter visningen fra begynnelsen. */
    (document.activeElement as HTMLElement | null)?.blur();
    overlay?.focus();
    let entered = false;
    overlay?.requestFullscreen?.().then(() => {
      entered = true;
    }).catch(() => undefined);
    const onFullscreenChange = () => {
      if (entered && !document.fullscreenElement) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      else if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        stepBy(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
        event.preventDefault();
        stepBy(-1);
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.removeEventListener("keydown", onKeyDown);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    };
  }, [open, count]);
  const frame = frames[current];
  const shown = frame;
  /** Forrige side som ble vist, så en overgang mellom to sider av samme lysbilde kan rulle i stedet for å bytte brått. */
  const previousShown = useRef<SlideFrame | undefined>(undefined);
  const previous = previousShown.current;
  const scrollFrom =
    previous && previous !== shown && previous.kind === "slide" && shown?.kind === "slide" && previous.title === shown.title && previous.section === shown.section && previous.page !== shown.page && previous.range
      ? previous.range
      : undefined;
  useEffect(() => {
    previousShown.current = open ? shown : undefined;
  });
  /** Logoen i malen er beskåret til firkanten og «BI» (venstre 44,5 % av bildet). */
  const logoAt = (left: number) => (
    <div style={{ position: "absolute", left, top: 42, width: 139, height: 142, overflow: "hidden" }}>
      <img src={biLogoWhite} alt="BI Norwegian Business School" style={{ display: "block", width: 312 }} />
    </div>
  );
  const frameTitleStyle = { margin: 0, fontFamily: "var(--bi-font-family-brand)", fontWeight: 500, fontSize: 64, lineHeight: 0.9 } as const;
  return (
    <>
      <Button
        size="medium"
        variant="outlined"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
      >
        {label}
      </Button>
      {open &&
        frame &&
        shown &&
        createPortal(
          <div ref={overlayRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "#001932", outline: "none" }}>
            <SlideMeasurer slides={allSlides} onMeasured={setPageMap} />
            <div style={{ position: "relative", width: slideStage.width * stageScale, height: slideStage.height * stageScale, overflow: "hidden" }}>
              <div
                key={current}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: slideStage.width,
                  height: slideStage.height,
                  transform: `scale(${stageScale})`,
                  transformOrigin: "top left",
                  overflow: "hidden",
                  background: shown.kind === "slide" ? "#EBF3FF" : frame.kind === "cover" ? slideBackground.cover : slideBackground.section,
                  color: "#093F82",
                }}
              >
                {frame.kind === "cover" && (
                  <>
                    {coverShapes}
                    {logoAt(989)}
                    <div style={{ position: "absolute", left: 1013, top: 504, width: 795, height: 231, display: "flex", alignItems: "flex-end" }}>
                      <h1 style={{ ...frameTitleStyle, color: "#FFFFFF" }}>{coverTitle}</h1>
                    </div>
                    <img src={biAccreditationWhite} alt="" style={{ position: "absolute", left: 1013, top: 979, width: 265, height: 51 }} />
                  </>
                )}
                {frame.kind === "section" && (
                  <>
                    {sectionShapes}
                    {logoAt(68)}
                    <div style={{ position: "absolute", left: 91, top: 304, width: 795, height: 431, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 24 }}>
                      <div style={{ fontFamily: "var(--bi-font-family-brand)", fontSize: 160, lineHeight: 1, color: "#0A64FF" }}>{frame.number}</div>
                      <h1 style={{ ...frameTitleStyle, color: "#FFFFFF" }}>{frame.title}</h1>
                    </div>
                  </>
                )}
                {shown.kind === "slide" && (
                  <>
                    <div style={{ position: "absolute", left: 110, top: 56, width: 1700, fontSize: 32, fontWeight: 700, lineHeight: 1, color: "#0A64FF" }}>{shown.section}</div>
                    <div style={{ position: "absolute", left: 110, top: 108, width: 1700, boxSizing: "border-box" }}>
                      <h1 ref={(element) => {
                        if (!element) return;
                        setTitleHeight(element.offsetHeight);
                        // Bredden på selve teksten, så innledningen kan stå til høyre for tittelen når det er plass.
                        const range = document.createRange();
                        range.selectNodeContents(element);
                        setTitleWidth(Math.max(...[...range.getClientRects()].map((rect) => rect.right)) - element.getBoundingClientRect().left);
                      }} style={{ ...frameTitleStyle, color: "#093F82", fontVariantNumeric: "tabular-nums" }}>{shown.pages > 1 ? `${shown.title} (${shown.page + 1}/${shown.pages})` : shown.title}</h1>
                    </div>
                    {lead && (() => {
                      // Innledningen står øverst til høyre ved siden av tittelen. Er tittelen for lang, står den rett under tittelen, til venstre.
                      const besideWidth = Math.min(620, 1700 - titleWidth / stageScale - 64);
                      const beside = !titleWidth || besideWidth >= 300;
                      return (
                        <p
                          ref={(element) => {
                            if (element) setLeadHeight(element.offsetTop + element.offsetHeight);
                          }}
                          style={{ position: "absolute", margin: 0, fontSize: beside && besideWidth < 480 ? 22 : 26, lineHeight: 1.35, color: "var(--bi-color-primary-text-secondary)", ...(beside ? { right: 110, top: 108, width: besideWidth, textAlign: "left" } : { left: 111, top: 108 + titleHeight + 16, width: 1200 }) }}
                        >
                          {lead}
                        </p>
                      );
                    })()}
                    <FitSlideContent revealRef={revealRef} startRevealed={fromEnd.current} stageScale={stageScale} range={shown.range} fill={shown.pages === 1} onLead={setLead} scrollFrom={scrollFrom} top={Math.max(titleHeight ? Math.min(slideContentRegion.top, 108 + titleHeight + 24) : slideContentRegion.top, lead && leadHeight ? leadHeight + 24 : 0)}>{shown.content}</FitSlideContent>
                    <div style={{ position: "absolute", left: 111, top: 1033, fontSize: 16, color: "var(--bi-color-primary-text-secondary)" }}>{current + 1}</div>
                    <div style={{ position: "absolute", left: 172, top: 1034, fontSize: 16, color: "var(--bi-color-primary-text-secondary)" }}>Innsikt · {shown.section}</div>
                  </>
                )}
              </div>
            </div>
            <div style={{ position: "absolute", top: 12, right: 24, display: "flex", alignItems: "center", gap: 12 }}>
              <style>{pptControlsCss}</style>
              <div className="ppt-controls" style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--bi-scale-2x)", padding: "4px 10px", borderRadius: 999, background: "rgba(0, 25, 50, 0.7)" }}>
                <button type="button" className="ppt-control" data-icon aria-label="Forrige lysbilde" disabled={current === 0} onClick={() => stepBy(-1)}>
                  <ChevronLeftIcon aria-hidden="true" />
                </button>
                <span style={{ color: "#FFFFFF", fontSize: "1rem", minWidth: 64, textAlign: "center" }}>
                  {current + 1} / {count}
                </span>
                <button type="button" className="ppt-control" data-icon aria-label="Neste lysbilde" disabled={current === count - 1} onClick={() => stepBy(1)}>
                  <ChevronRightIcon aria-hidden="true" />
                </button>
              </div>
              <div style={{ padding: "4px 10px", borderRadius: 999, background: "rgba(0, 25, 50, 0.7)" }}>
                <button type="button" className="ppt-control" onClick={() => setOpen(false)}>
                  Avslutt fullskjerm
                  <CrossThickIcon aria-hidden="true" />
                </button>
              </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export const roundButtonStyle = (disabled: boolean) =>
  ({
    borderRadius: "50%",
    "--bic-button-background": "var(--bi-basic-white)",
    "--bic-button-box-shadow": "0 0 0 1px var(--bi-color-primary-stroke) inset",
    opacity: disabled ? 0.45 : 1,
  }) as React.CSSProperties;

export function Carousel({ slides, heading, deck }: { slides: Slide[]; heading: React.ReactNode; deck?: { id: string; title: string } }) {
  const [rawIndex, setIndex] = useState(0);
  const [heights, setHeights] = useState<number[]>([]);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const count = slides.length;
  const index = Math.min(rawIndex, count - 1);
  useEffect(() => {
    if (!deck) return;
    insightDecks.set(deck.id, { title: deck.title, slides });
    insightListeners.forEach((listener) => listener());
  });
  useEffect(() => {
    if (!deck) return;
    const { id } = deck;
    return () => {
      insightDecks.delete(id);
      insightListeners.forEach((listener) => listener());
    };
  }, [deck?.id]);
  useEffect(() => {
    const observer = new ResizeObserver(() => setHeights(slideRefs.current.slice(0, count).map((element) => element?.offsetHeight ?? 0)));
    slideRefs.current.slice(0, count).forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, [count]);
  const height = heights[index] || undefined;
  const go = (next: number) => setIndex(Math.min(slides.length - 1, Math.max(0, next)));
  const roundButton = roundButtonStyle;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        {heading}
        {slides.length > 1 && (
        <div style={{ display: "flex", alignItems: "center", gap: "var(--bi-scale-3x)" }}>
          <span style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "1.25rem" }}>
            {index + 1} / {slides.length}
          </span>
          <Button icon size="large" variant="outlined" aria-label="Forrige" disabled={index === 0} onClick={() => go(index - 1)} style={roundButton(index === 0)}>
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button icon size="large" variant="outlined" aria-label="Neste" disabled={index === slides.length - 1} onClick={() => go(index + 1)} style={roundButton(index === slides.length - 1)}>
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
        )}
      </div>
      <div style={{ overflow: "clip", minWidth: 0, height, transition: "height 300ms ease" }}>
        <div style={{ display: "flex", alignItems: "flex-start", transform: `translateX(-${index * 100}%)`, transition: "transform 300ms ease" }}>
          {slides.map(({ title, content }, slideIndex) => (
            <div
              key={title}
              ref={(element) => {
                slideRefs.current[slideIndex] = element;
              }}
              inert={slideIndex !== index}
              aria-hidden={slideIndex !== index}
              style={{
                flex: "0 0 100%",
                minWidth: 0,
                boxSizing: "border-box",
                overflowX: "auto",
                background: "var(--bi-color-neutral-surface-subtle)",
                border: "1px solid var(--bi-color-primary-stroke-subtle)",
                borderRadius: "var(--bi-radius-large)",
                padding: 24,
              }}
            >
              <h4 style={{ ...summaryHeading, margin: "0 0 16px", minHeight: 32, display: "flex", alignItems: "center" }}>{title}</h4>
              {content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type EnglishName = { no: string; en: string; terms: string };

/** Engelske forslag til fagområder og underkategorier, basert på begreper fra tittelene til studiene og kursene. */
const englishNames: { area: EnglishName; subcategories: EnglishName[] }[] = [
  {
    area: { no: "Finans, økonomi og regnskap", en: "Finance, Economics and Accounting", terms: "Major in Finance, Major in Economics, Major in Accounting and Business Control" },
    subcategories: [
      { no: "Bedriftsøkonomi og økonomistyring", en: "Business Administration and Management Accounting", terms: "Business Administration, Business, Accounting and Business Control" },
      { no: "Finans og investering", en: "Finance and Investment", terms: "Major in Finance, Quantitative Finance" },
      { no: "Bærekraftig finans", en: "Sustainable Finance", terms: "Sustainable Finance, ESG" },
      { no: "Fintech", en: "Fintech", terms: "Fintech, AI in Financial Services" },
      { no: "Regnskap og revisjon", en: "Accounting and Auditing", terms: "Accounting, Auditing" },
      { no: "Samfunnsøkonomi og matematikk", en: "Economics and Mathematics", terms: "Major in Economics, Applied Microeconomics, Mathematics for Economists" },
    ],
  },
  {
    area: { no: "KI, digitalisering og analytics", en: "AI, Digitalisation and Analytics", terms: "Digital Business, Business Analytics, Generative AI for Business" },
    subcategories: [
      { no: "Digital transformasjon", en: "Digital Transformation", terms: "Digital Transformation, Digital Business" },
      { no: "Data science og analytics", en: "Data Science and Analytics", terms: "Data Science for Business, Business Analytics" },
      { no: "KI", en: "AI", terms: "Generative AI for Business, AI for Strategic Management" },
      { no: "Statistikk og metode", en: "Statistics and Quantitative Methods", terms: "Statistics, Data Analysis" },
      { no: "KI-etikk, regulering og personvern", en: "AI Ethics, Regulation and Data Privacy", terms: "Responsible AI Leadership, AI Act, GDPR" },
    ],
  },
  {
    area: { no: "Juss, skatt og eiendom", en: "Law, Tax and Real Estate", terms: "Business Law, Tax Law, Real Estate" },
    subcategories: [
      { no: "Compliance", en: "Compliance", terms: "Compliance, Governance, Risk Management" },
      { no: "Eiendomsmegling", en: "Real Estate Brokerage", terms: "Real Estate Brokerage" },
      { no: "Forretningsjus og rettsvitenskap", en: "Business Law and Legal Studies", terms: "Business Law, Corporate Law" },
      { no: "Arbeidsrett", en: "Employment Law", terms: "Employment Law" },
      { no: "Skatt og avgift", en: "Taxation and VAT", terms: "Taxation, VAT, Transfer Pricing, International Tax Law" },
    ],
  },
  {
    area: { no: "Helse, skole og barnehage", en: "Health, Schools and Early Childhood", terms: "Healthcare Management, Educational Leadership" },
    subcategories: [
      { no: "Helse", en: "Healthcare", terms: "Healthcare Management, Quality in Healthcare" },
      { no: "Skole og barnehage", en: "School and Early Childhood Education", terms: "Educational Leadership, Principal Programme" },
    ],
  },
  {
    area: { no: "HR og organisasjonsutvikling", en: "HR and Organisational Development", terms: "HRM, Organisational Psychology, Change Management" },
    subcategories: [
      { no: "Arbeidsmiljø", en: "Work Environment and Wellbeing", terms: "Work Environment, Motivation, Occupational Health and Safety" },
      { no: "Organisasjonspsykologi", en: "Organisational Psychology", terms: "Leadership and Organisational Psychology" },
      { no: "Endringsledelse", en: "Change Management", terms: "Change Management, Leadership, Change and Analytics" },
      { no: "HR og personalledelse", en: "Human Resource Management", terms: "HRM, Recruitment and Onboarding" },
    ],
  },
  {
    area: { no: "Innovasjon, bærekraft og logistikk", en: "Innovation, Sustainability and Logistics", terms: "Major in Innovation and Entrepreneurship, Major in Logistics, Operations, and Supply Chain Management" },
    subcategories: [
      { no: "Innovasjon og entreprenørskap", en: "Innovation and Entrepreneurship", terms: "Innovation and Entrepreneurship" },
      { no: "Bærekraft", en: "Sustainability", terms: "Sustainability, ESG, Green Growth" },
      { no: "Logistikk og forsyningskjeder", en: "Logistics and Supply Chain Management", terms: "Supply Chain Management, Major in Logistics, Operations, and Supply Chain Management" },
    ],
  },
  {
    area: { no: "Markedsføring, kommunikasjon og kultur", en: "Marketing, Communication and Culture", terms: "Strategic Marketing Management, Business Communication, International Management" },
    subcategories: [
      { no: "Kunde- og markedsinnsikt", en: "Customer and Market Insight", terms: "Customer and Market Analytics, Marketing Analytics, Consumer Psychology" },
      { no: "Markedsføring", en: "Marketing", terms: "Strategic Marketing Management, Digital Marketing" },
      { no: "Kultur og internasjonal business", en: "Culture and International Business", terms: "International Management, Culture and Ethics" },
      { no: "Kommunikasjon", en: "Strategic Communication", terms: "Business Communication, Marketing Communication" },
    ],
  },
  {
    area: { no: "Ledelse og strategi", en: "Leadership and Strategy", terms: "Bachelor in Management, Master of Management, Leadership in Action, Major in Strategy" },
    subcategories: [
      { no: "Generell ledelse og lederutvikling", en: "General Management and Leadership Development", terms: "Bachelor in Management, Executive MBA, Master of Management, Leadership in Action, Coaching, Negotiation, Leadership Communication" },
      { no: "Prosjektledelse", en: "Project Management", terms: "Project Management, Agile" },
      { no: "Sikkerhets- og beredskapsledelse", en: "Security and Emergency Leadership", terms: "Security Management, Crisis Management" },
      { no: "HR-ledelse og endringsledelse", en: "HR Leadership and Change Management", terms: "Team Leadership, Organisational Psychology, HRM, Work Environment, Change Management, Leadership, Change and Analytics" },
      { no: "Strategisk ledelse", en: "Strategy and Strategic Management", terms: "Major in Strategy, Strategic Management, Ocean Industry Leadership" },
      { no: "Helse-, skole- og barnehageledelse", en: "Healthcare, School and Early Childhood Leadership", terms: "Healthcare Management, Educational Leadership" },
    ],
  },
  {
    area: { no: "Sikkerhet og beredskap", en: "Security and Emergency Preparedness", terms: "Security Management, Crisis Management" },
    subcategories: [
      { no: "Beredskap og krisehåndtering", en: "Emergency Preparedness and Crisis Management", terms: "Crisis Management, Counter-Terrorism" },
      { no: "Sikkerhetsledelse og cybersikkerhet", en: "Security Management and Cybersecurity", terms: "Security Management, Cybersecurity" },
    ],
  },
];

const blueShades = [
  "var(--bi-primary-90)",
  "var(--bi-primary-40)",
  "var(--bi-primary-60)",
  "var(--bi-primary-20)",
  "var(--bi-primary-80)",
  "var(--bi-primary-30)",
  "var(--bi-primary-50)",
  "var(--bi-primary-10)",
  "var(--bi-primary-70)",
];

const entryArea = (entry: string) => entry.split(" › ")[0];
const entrySub = (entry: string) => entry.split(" › ")[1];

const shortOldName = (name: string) => name;

const sankeyLeft = [
  "Finans, økonomi og styring",
  "Ledelse",
  "Organisasjonsutvikling og Human Resource Management",
  "Strategi, innovasjon og bærekraft",
  "Markedsføring, kommunikasjon og kultur",
  "Digitalisering og Analytics",
  "Eiendom, varehandel og forretningsjus",
  "Offentlig sektor",
  "Internasjonal Business",
  "Prosjektledelse",
  noOldArea,
];
const sankeyRight = [
  "Finans, økonomi og regnskap",
  "Ledelse og strategi",
  "HR og organisasjonsutvikling",
  "Innovasjon, bærekraft og logistikk",
  "Markedsføring, kommunikasjon og kultur",
  "KI, digitalisering og analytics",
  "Juss, skatt og eiendom",
  "Helse, skole og barnehage",
  "Sikkerhet og beredskap",
];

function BeforeAfterSankey() {
  const [focus, setFocus] = useState<{ side: "old" | "new"; name: string } | null>(null);
  const inPresentation = useContext(PresentationContext);
  const width = inPresentation ? 780 : 640;
  const nodeWidth = 14;
  const gap = 9;
  const flows = new Map<string, number>();
  const leftCounts = new Map<string, number>();
  const rightCounts = new Map<string, number>();
  let totalFlow = 0;
  for (const row of summaryRows) {
    const previous = row[4].split("; ").filter((p) => p !== "–");
    const keys = previous.length ? previous : [noOldArea];
    const extraTargets = row[6].split("; ").slice(1).map((entry) => entry.split(" › ")[0]).filter((area) => area !== row[0]);
    for (const target of [row[0], ...extraTargets]) {
      for (const key of keys) flows.set(`${key}|${target}`, (flows.get(`${key}|${target}`) ?? 0) + 1 / keys.length);
      rightCounts.set(target, (rightCounts.get(target) ?? 0) + 1);
      totalFlow++;
    }
    for (const key of keys) leftCounts.set(key, (leftCounts.get(key) ?? 0) + 1);
  }
  // Skalaen gir et høyere diagram enn før, og høyden vokser med antall ekstra plasseringer
  const gaps = gap * (sankeyLeft.length - 1);
  const scale = ((inPresentation ? 620 : 720) - gaps) / summaryRows.length;
  const height = totalFlow * scale + gaps;
  const leftTotals = new Map(sankeyLeft.map((name) => [name, sankeyRight.reduce((sum, to) => sum + (flows.get(`${name}|${to}`) ?? 0), 0)]));
  const rightTotals = new Map(sankeyRight.map((name) => [name, sankeyLeft.reduce((sum, from) => sum + (flows.get(`${from}|${name}`) ?? 0), 0)]));
  const rightHeight = totalFlow * scale + gap * (sankeyRight.length - 1);
  const rightOffset = (height - rightHeight) / 2;

  const leftY = new Map<string, number>();
  let cursor = 0;
  for (const name of sankeyLeft) {
    leftY.set(name, cursor);
    cursor += (leftTotals.get(name) ?? 0) * scale + gap;
  }
  const rightY = new Map<string, number>();
  cursor = rightOffset;
  for (const name of sankeyRight) {
    rightY.set(name, cursor);
    cursor += (rightTotals.get(name) ?? 0) * scale + gap;
  }
  const leftCursor = new Map(leftY);
  const rightCursor = new Map(rightY);
  const bands: { from: string; to: string; value: number; y0: number; y1: number }[] = [];
  for (const from of sankeyLeft) {
    for (const to of sankeyRight) {
      const value = flows.get(`${from}|${to}`) ?? 0;
      if (value <= 0) continue;
      bands.push({ from, to, value, y0: leftCursor.get(from) ?? 0, y1: 0 });
      leftCursor.set(from, (leftCursor.get(from) ?? 0) + value * scale);
    }
  }
  for (const to of sankeyRight) {
    for (const band of bands.filter((candidate) => candidate.to === to).sort((a, b) => sankeyLeft.indexOf(a.from) - sankeyLeft.indexOf(b.from))) {
      band.y1 = rightCursor.get(to) ?? 0;
      rightCursor.set(to, (rightCursor.get(to) ?? 0) + band.value * scale);
    }
  }
  const isActive = (band: { from: string; to: string }) => !focus || (focus.side === "old" ? band.from === focus.name : band.to === focus.name);
  const leftColor = (name: string) => {
    const target = oldAreaCatalog[name]?.to;
    return target ? areaColor(target) : name === noOldArea ? "#d5dde4" : "#c8d1db";
  };
  const count = (name: string) => leftCounts.get(name) ?? 0;
  const newCount = (name: string) => rightCounts.get(name) ?? 0;

  // Tredje nivå (kun hoved og ekstra samlet): fra totalen i hvert nye fagområde videre til bare dem som har det som hovedfagområde
  const kindGap = inPresentation ? 476 : 380;
  const kindX = width + kindGap;
  const viewWidth = 330 + kindX + nodeWidth + 520;
  const fontSize = (12 * 1884) / 1280;
  const mainCount = (name: string) => beforeAfter.after.get(name)?.count ?? 0;
  // Båndet starter like høyt som hele fagområdet og smalner gradvis inn til de som har det som hovedfagområde. Hovedfagområdet står midt for fagområdet.
  const kindBands = sankeyRight
    .filter((area) => mainCount(area) > 0)
    .map((area) => {
      const fullHeight = (rightTotals.get(area) ?? 0) * scale;
      const mainHeight = mainCount(area) * scale;
      const top = rightY.get(area) ?? 0;
      return { area, value: mainCount(area), top, fullHeight, mainHeight, y: top + (fullHeight - mainHeight) / 2 };
    });
  const isKindActive = (area: string) =>
    !focus || (focus.side === "new" ? area === focus.name : (flows.get(`${focus.name}|${area}`) ?? 0) > 0);
  const bandPath = (x0: number, x1: number, y0: number, y1: number, h: number, endHeight = h) => {
    const c = (x1 - x0) / 2;
    return `M ${x0} ${y0} C ${x0 + c} ${y0} ${x1 - c} ${y1} ${x1} ${y1} L ${x1} ${y1 + endHeight} C ${x1 - c} ${y1 + endHeight} ${x0 + c} ${y0 + h} ${x0} ${y0 + h} Z`;
  };
  const halo = { stroke: "#fff", strokeWidth: 4, paintOrder: "stroke" as const };
  // Kolonnetitlene står midt over teksten til fagområdene i hver kolonne, med en strek under som viser kolonnebredden
  const textWidth = (lines: string[]) => Math.max(...lines.map((line) => line.length)) * fontSize * 0.55;
  const columnWidth = (lines: string[][]) => Math.max(...lines.map(textWidth));
  const leftWidth = columnWidth(sankeyLeft.map((name) => [...wrapLabel(shortOldName(name), 34).slice(0, -1), `${wrapLabel(shortOldName(name), 34).slice(-1)[0]} ${count(name)}`]));
  const rightWidth = columnWidth(kindBands.map(({ area, value }) => [`${wrapLabel(`Hovedfagområde: ${areaShortName[area] ?? area}`, 42).slice(-1)[0]} ${value}`, ...wrapLabel(`Hovedfagområde: ${areaShortName[area] ?? area}`, 42)]));
  const headers = [
    { label: "BI.no nå", center: -8 - leftWidth / 2 },
    { label: "Migrering", center: (nodeWidth + width - nodeWidth) / 2 },
    { label: "Hovedfagområde + Ekstra fagområder", center: (width - nodeWidth + kindX) / 2 },
    { label: "Kun hovedfagområde", center: kindX + nodeWidth + 8 + rightWidth / 2 },
  ];
  // Tittelraden er en tabellrad: skillelinjene ligger der kolonnene i diagrammet starter og slutter
  const headerDividers = [nodeWidth, width - nodeWidth, kindX];
  const headerLeft = -330;
  const headerRight = viewWidth - 330;

  return (
    <svg viewBox={`-330 -60 ${viewWidth} ${height + 70}`} role="img" aria-label="Fra gamle fagområder til nye fagområder, både hoved og ekstra, og videre til bare hovedfagområdene" style={{ width: "100%", height: "auto", margin: "0 0 20px" }} onMouseLeave={() => setFocus(null)}>
      <g stroke="#90a3b7" strokeWidth={2}>
        <line x1={headerLeft} x2={headerRight} y1={-56} y2={-56} />
        <line x1={headerLeft} x2={headerRight} y1={-6} y2={-6} />
        {headerDividers.map((x) => (
          <line key={x} x1={x} x2={x} y1={-56} y2={-6} />
        ))}
      </g>
      <g fontSize={fontSize * 1.1} fontWeight={700} fill="#222d38" textAnchor="middle" dominantBaseline="middle">
        {headers.map(({ label, center }) => (
          <text key={label} x={center} y={-31}>
            {label}
          </text>
        ))}
      </g>
      {bands.map((band) => {
        const h = band.value * scale;
        const path = bandPath(nodeWidth, width - nodeWidth, band.y0, band.y1, h);
        return (
          <path key={`${band.from}|${band.to}`} d={path} fill={areaColor(band.to)} fillOpacity={isActive(band) ? (focus ? 0.8 : 0.5) : 0.06}>
            <title>{`${band.from} → ${band.to}: ${Math.round(band.value * 10) / 10}`}</title>
          </path>
        );
      })}
      {kindBands.map((band) => (
        <path key={band.area} d={bandPath(width, kindX, band.top, band.y, band.fullHeight, band.mainHeight)} fill={areaColor(band.area)} fillOpacity={isKindActive(band.area) ? (focus ? 0.8 : 0.5) : 0.06}>
          <title>{`${band.area} → Hovedfagområde for ${areaShortName[band.area] ?? band.area}: ${band.value} av ${newCount(band.area)}`}</title>
        </path>
      ))}
      {sankeyLeft.map((name) => {
        const y = leftY.get(name) ?? 0;
        const h = Math.max((leftTotals.get(name) ?? 0) * scale, 2);
        return (
          <g key={name} onMouseEnter={() => setFocus({ side: "old", name })} opacity={!focus || (focus.side === "old" && focus.name === name) || bands.some((b) => b.from === name && isActive(b)) ? 1 : 0.35}>
            <rect x={0} y={y} width={nodeWidth} height={h} fill={leftColor(name)} />
            <text x={-8} y={y + h / 2} textAnchor="end" dominantBaseline="middle" fontSize={fontSize} fill="#222d38" textDecoration={oldAreaCatalog[name]?.kind === "removed" ? "line-through" : undefined}>
              {wrapLabel(shortOldName(name), 34).map((line, lineIndex, all) => (
                <tspan key={line} x={-8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                  {line}
                  {lineIndex === all.length - 1 && <tspan fontWeight="700"> {count(name)}</tspan>}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      {sankeyRight.map((name) => {
        const y = rightY.get(name) ?? 0;
        const h = Math.max((rightTotals.get(name) ?? 0) * scale, 2);
        return (
          <g key={name} onMouseEnter={() => setFocus({ side: "new", name })} opacity={!focus || (focus.side === "new" && focus.name === name) || bands.some((b) => b.to === name && isActive(b)) ? 1 : 0.35}>
            <rect x={width - nodeWidth} y={y} width={nodeWidth} height={h} fill={areaColor(name)} />
            <text x={width + 8} y={y + h / 2} textAnchor="start" dominantBaseline="middle" fontSize={fontSize} fill="#222d38" {...halo}>
              {wrapLabel(areaShortName[name] ?? name, 28).map((line, lineIndex, all) => (
                <tspan key={line} x={width + 8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                  {line}
                  {lineIndex === all.length - 1 && <tspan fontWeight="700"> {newCount(name)}</tspan>}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      {kindBands.map(({ area, value, y }) => (
        <g key={area} onMouseEnter={() => setFocus({ side: "new", name: area })} opacity={isKindActive(area) ? 1 : 0.35}>
          <rect x={kindX} y={y} width={nodeWidth} height={Math.max(value * scale, 2)} fill={areaColor(area)} />
          <text x={kindX + nodeWidth + 8} y={y + (value * scale) / 2} dominantBaseline="middle" fontSize={fontSize} fill="#222d38">
            {wrapLabel(`Hovedfagområde: ${areaShortName[area] ?? area}`, 42).map((line, lineIndex, all) => (
              <tspan key={line} x={kindX + nodeWidth + 8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                {line}
                {lineIndex === all.length - 1 && <tspan fontWeight="700"> {value}</tspan>}
              </tspan>
            ))}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Som BeforeAfterSankey, men fra gamle fagområder til de nye underkategoriene (hoved + ekstra) og videre til bare hovedplasseringene. */
function SubcategoryMigrationSankey() {
  const [focus, setFocus] = useState<{ side: "old" | "new"; name: string } | null>(null);
  const inPresentation = useContext(PresentationContext);
  const width = inPresentation ? 1320 : 640;
  const nodeWidth = 14;
  const gap = 5;
  const areaGap = 14;
  const scale = 3;
  const kindGap = inPresentation ? 740 : 380;
  const kindX = width + kindGap;
  const viewWidth = 330 + kindX + nodeWidth + 520;
  const fontSize = (12 * 1884) / 1280;
  const minNode = fontSize * 1.25;

  const flows = new Map<string, number>();
  const leftCounts = new Map<string, number>();
  const placements = new Map<string, { total: number; main: number }>();
  for (const row of summaryRows) {
    const previous = row[4].split("; ").filter((p) => p !== "–");
    const keys = previous.length ? previous : [noOldArea];
    row[6].split("; ").forEach((entry, index) => {
      const current = placements.get(entry) ?? { total: 0, main: 0 };
      current.total += 1;
      if (index === 0) current.main += 1;
      placements.set(entry, current);
      for (const key of keys) flows.set(`${key}|${entry}`, (flows.get(`${key}|${entry}`) ?? 0) + 1 / keys.length);
    });
    for (const key of keys) leftCounts.set(key, (leftCounts.get(key) ?? 0) + 1);
  }
  const rightList = sankeyRight.flatMap((area) =>
    [...placements.keys()]
      .filter((entry) => entry.startsWith(`${area} › `))
      .sort((a, b) => (placements.get(b)?.total ?? 0) - (placements.get(a)?.total ?? 0) || a.localeCompare(b, "nb")),
  );
  const subName = (entry: string) => entry.split(" › ")[1];
  const areaOf = (entry: string) => entry.split(" › ")[0];
  const leftTotals = new Map(sankeyLeft.map((name) => [name, rightList.reduce((sum, to) => sum + (flows.get(`${name}|${to}`) ?? 0), 0)]));
  const rightSize = (entry: string) => Math.max((placements.get(entry)?.total ?? 0) * scale, minNode);

  const leftY = new Map<string, number>();
  let cursor = 0;
  for (const name of sankeyLeft) {
    leftY.set(name, cursor);
    cursor += (leftTotals.get(name) ?? 0) * scale + 9;
  }
  const leftHeight = cursor - 9;
  const rightY = new Map<string, number>();
  cursor = 0;
  rightList.forEach((entry, index) => {
    if (index > 0) cursor += areaOf(entry) === areaOf(rightList[index - 1]) ? gap : areaGap;
    rightY.set(entry, cursor);
    cursor += rightSize(entry);
  });
  const rightHeight = cursor;
  const height = Math.max(leftHeight, rightHeight);
  const leftShift = (height - leftHeight) / 2;
  const rightShift = (height - rightHeight) / 2;
  const leftTop = (name: string) => (leftY.get(name) ?? 0) + leftShift;
  const rightTop = (entry: string) => (rightY.get(entry) ?? 0) + rightShift;

  const leftCursor = new Map(sankeyLeft.map((name) => [name, leftTop(name)]));
  const rightCursor = new Map(rightList.map((entry) => [entry, rightTop(entry) + (rightSize(entry) - (placements.get(entry)?.total ?? 0) * scale) / 2]));
  const bands: { from: string; to: string; value: number; y0: number; y1: number }[] = [];
  for (const from of sankeyLeft) {
    for (const to of rightList) {
      const value = flows.get(`${from}|${to}`) ?? 0;
      if (value <= 0) continue;
      bands.push({ from, to, value, y0: leftCursor.get(from) ?? 0, y1: 0 });
      leftCursor.set(from, (leftCursor.get(from) ?? 0) + value * scale);
    }
  }
  for (const to of rightList) {
    for (const band of bands.filter((candidate) => candidate.to === to).sort((a, b) => sankeyLeft.indexOf(a.from) - sankeyLeft.indexOf(b.from))) {
      band.y1 = rightCursor.get(to) ?? 0;
      rightCursor.set(to, (rightCursor.get(to) ?? 0) + band.value * scale);
    }
  }
  const isActive = (band: { from: string; to: string }) => !focus || (focus.side === "old" ? band.from === focus.name : band.to === focus.name);
  const isKindActive = (entry: string) => !focus || (focus.side === "new" ? entry === focus.name : (flows.get(`${focus.name}|${entry}`) ?? 0) > 0);
  const leftColor = (name: string) => {
    const target = oldAreaCatalog[name]?.to;
    return target ? areaColor(target) : name === noOldArea ? "#d5dde4" : "#c8d1db";
  };
  const bandPath = (x0: number, x1: number, y0: number, y1: number, h: number, endHeight = h) => {
    const c = (x1 - x0) / 2;
    return `M ${x0} ${y0} C ${x0 + c} ${y0} ${x1 - c} ${y1} ${x1} ${y1} L ${x1} ${y1 + endHeight} C ${x1 - c} ${y1 + endHeight} ${x0 + c} ${y0 + h} ${x0} ${y0 + h} Z`;
  };
  const kindNodes = rightList
    .filter((entry) => (placements.get(entry)?.main ?? 0) > 0)
    .map((entry) => {
      const fullHeight = (placements.get(entry)?.total ?? 0) * scale;
      const mainHeight = (placements.get(entry)?.main ?? 0) * scale;
      const center = rightTop(entry) + rightSize(entry) / 2;
      return { entry, fullHeight, mainHeight, top: center - fullHeight / 2, y: center - mainHeight / 2, main: placements.get(entry)?.main ?? 0 };
    });
  const halo = { stroke: "#fff", strokeWidth: 4, paintOrder: "stroke" as const };

  const textWidth = (text: string) => text.length * fontSize * 0.55;
  const leftWidth = Math.max(...sankeyLeft.map((name) => textWidth(`${shortOldName(name)} ${leftCounts.get(name) ?? 0}`)));
  const kindWidth = Math.max(...kindNodes.map(({ entry, main }) => textWidth(`${subName(entry)} ${main}`)));
  const headers = [
    { label: "BI.no nå", center: -8 - Math.min(leftWidth, 300) / 2 },
    { label: "Migrering", center: width / 2 },
    { label: "Underkategorier (hoved + ekstra)", center: (width - nodeWidth + kindX) / 2 },
    { label: "Kun hovedplassering", center: kindX + nodeWidth + 8 + kindWidth / 2 },
  ];
  const headerDividers = [nodeWidth, width - nodeWidth, kindX];
  const headerLeft = -330;
  const headerRight = viewWidth - 330;

  return (
    <svg viewBox={`-330 -60 ${viewWidth} ${height + 70}`} role="img" aria-label="Fra gamle fagområder til nye underkategorier, både hoved og ekstra, og videre til bare hovedplasseringene" style={{ width: "100%", height: "auto", margin: "0 0 20px" }} onMouseLeave={() => setFocus(null)}>
      <g stroke="#90a3b7" strokeWidth={2}>
        <line x1={headerLeft} x2={headerRight} y1={-56} y2={-56} />
        <line x1={headerLeft} x2={headerRight} y1={-6} y2={-6} />
        {headerDividers.map((x) => (
          <line key={x} x1={x} x2={x} y1={-56} y2={-6} />
        ))}
      </g>
      <g fontSize={fontSize * 1.1} fontWeight={700} fill="#222d38" textAnchor="middle" dominantBaseline="middle">
        {headers.map(({ label, center }) => (
          <text key={label} x={center} y={-31}>
            {label}
          </text>
        ))}
      </g>
      {bands.map((band) => (
        <path key={`${band.from}|${band.to}`} d={bandPath(nodeWidth, width - nodeWidth, band.y0, band.y1, band.value * scale)} fill={areaColor(areaOf(band.to))} fillOpacity={isActive(band) ? (focus ? 0.8 : 0.5) : 0.06}>
          <title>{`${band.from} → ${band.to}: ${Math.round(band.value * 10) / 10}`}</title>
        </path>
      ))}
      {kindNodes.map(({ entry, top, y, fullHeight, mainHeight }) => (
        <path key={entry} d={bandPath(width, kindX, top, y, fullHeight, mainHeight)} fill={areaColor(areaOf(entry))} fillOpacity={isKindActive(entry) ? (focus ? 0.8 : 0.5) : 0.06}>
          <title>{`${entry}: ${placements.get(entry)?.main} av ${placements.get(entry)?.total} har den som hovedplassering`}</title>
        </path>
      ))}
      {sankeyLeft.map((name) => {
        const y = leftTop(name);
        const h = Math.max((leftTotals.get(name) ?? 0) * scale, 2);
        return (
          <g key={name} onMouseEnter={() => setFocus({ side: "old", name })} opacity={!focus || (focus.side === "old" && focus.name === name) || bands.some((b) => b.from === name && isActive(b)) ? 1 : 0.35}>
            <rect x={0} y={y} width={nodeWidth} height={h} fill={leftColor(name)} />
            <text x={-8} y={y + h / 2} textAnchor="end" dominantBaseline="middle" fontSize={fontSize} fill="#222d38" textDecoration={oldAreaCatalog[name]?.kind === "removed" ? "line-through" : undefined}>
              {wrapLabel(shortOldName(name), 34).map((line, lineIndex, all) => (
                <tspan key={line} x={-8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                  {line}
                  {lineIndex === all.length - 1 && <tspan fontWeight="700"> {leftCounts.get(name) ?? 0}</tspan>}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      {rightList.map((entry) => (
        <g key={entry} onMouseEnter={() => setFocus({ side: "new", name: entry })} opacity={!focus || (focus.side === "new" && focus.name === entry) || bands.some((b) => b.to === entry && isActive(b)) ? 1 : 0.35}>
          <rect x={width - nodeWidth} y={rightTop(entry)} width={nodeWidth} height={rightSize(entry)} fill={areaColor(areaOf(entry))} />
          <text x={width + 8} y={rightTop(entry) + rightSize(entry) / 2} dominantBaseline="middle" fontSize={fontSize} fill="#222d38" {...halo}>
            {subName(entry)}
            <tspan fontWeight="700"> {placements.get(entry)?.total}</tspan>
          </text>
        </g>
      ))}
      {kindNodes.map(({ entry, y, mainHeight, main }) => (
        <g key={entry} onMouseEnter={() => setFocus({ side: "new", name: entry })} opacity={isKindActive(entry) ? 1 : 0.35}>
          <rect x={kindX} y={y} width={nodeWidth} height={Math.max(mainHeight, 2)} fill={areaColor(areaOf(entry))} />
          <text x={kindX + nodeWidth + 8} y={y + mainHeight / 2} dominantBaseline="middle" fontSize={fontSize} fill="#222d38">
            {subName(entry)}
            <tspan fontWeight="700"> {main}</tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}

function PublicSectorSankey() {
  const targets = ["Helse, skole og barnehage", "Sikkerhet og beredskap", "Juss, skatt og eiendom"];
  const publicSector = "Offentlig sektor";
  /** Bare kurs som kom fra Offentlig sektor vises. Andre opprinnelser hører ikke hjemme i oversikten over skjulte fagområder. */
  const hiddenOrigins = new Set(["Eiendom, varehandel og forretningsjus", "Finans, økonomi og styring", "Strategi, innovasjon og bærekraft", noOldArea]);
  const width = 400;
  const nodeWidth = 14;
  const gap = 9;
  const scale = 5;
  const originsOf = (row: Row) => {
    const previous = row[4].split("; ").filter((p) => p !== "–");
    if (!previous.length) return [noOldArea];
    return [previous.includes(publicSector) ? publicSector : previous[0]];
  };
  const targetRows = summaryRows.filter((row) => targets.includes(row[0]) && !originsOf(row).some((origin) => hiddenOrigins.has(origin)));
  const nodeOf = (key: string) => key;
  const flows = new Map<string, number>();
  const counts = new Map<string, number>();
  for (const row of targetRows) {
    const keys = originsOf(row);
    for (const key of keys) {
      const node = nodeOf(key);
      flows.set(`${node}|${row[0]}`, (flows.get(`${node}|${row[0]}`) ?? 0) + 1 / keys.length);
      counts.set(node, (counts.get(node) ?? 0) + 1);
    }
  }
  const targetCenter = (name: string) => {
    const total = targets.reduce((sum, to) => sum + (flows.get(`${name}|${to}`) ?? 0), 0);
    return targets.reduce((sum, to, index) => sum + index * (flows.get(`${name}|${to}`) ?? 0), 0) / (total || 1);
  };
  const left = [...counts.keys()].sort((a, b) => targetCenter(a) - targetCenter(b) || (counts.get(b) ?? 0) - (counts.get(a) ?? 0));
  const sumOf = (list: string[], other: (name: string) => string) => (name: string) => list.reduce((sum, item) => sum + (flows.get(other(item) + "|" + name) ?? 0), 0);
  const leftTotals = new Map(left.map((name) => [name, targets.reduce((sum, to) => sum + (flows.get(`${name}|${to}`) ?? 0), 0)]));
  const rightTotals = new Map(targets.map((name) => [name, sumOf(left, (item) => item)(name)]));
  const minNode = 30;
  const leftSize = (name: string) => Math.max((leftTotals.get(name) ?? 0) * scale, minNode);
  const rightSize = (name: string) => Math.max((rightTotals.get(name) ?? 0) * scale, minNode);
  const leftHeight = left.reduce((sum, name) => sum + leftSize(name), 0) + gap * (left.length - 1);
  const rightHeight = targets.reduce((sum, name) => sum + rightSize(name), 0) + gap * (targets.length - 1);
  const height = Math.max(leftHeight, rightHeight);

  const place = (names: string[], size: (name: string) => number, offset: number) => {
    const positions = new Map<string, number>();
    let cursor = offset;
    for (const name of names) {
      positions.set(name, cursor);
      cursor += size(name) + gap;
    }
    return positions;
  };
  const leftY = place(left, leftSize, (height - leftHeight) / 2);
  const rightY = place(targets, rightSize, (height - rightHeight) / 2);
  const leftCursor = new Map(left.map((name) => [name, (leftY.get(name) ?? 0) + (leftSize(name) - (leftTotals.get(name) ?? 0) * scale) / 2]));
  const rightCursor = new Map(targets.map((name) => [name, (rightY.get(name) ?? 0) + (rightSize(name) - (rightTotals.get(name) ?? 0) * scale) / 2]));
  const bands: { from: string; to: string; value: number; y0: number; y1: number }[] = [];
  for (const from of left) {
    for (const to of targets) {
      const value = flows.get(`${from}|${to}`) ?? 0;
      if (value <= 0) continue;
      bands.push({ from, to, value, y0: leftCursor.get(from) ?? 0, y1: 0 });
      leftCursor.set(from, (leftCursor.get(from) ?? 0) + value * scale);
    }
  }
  for (const to of targets) {
    for (const band of bands.filter((candidate) => candidate.to === to)) {
      band.y1 = rightCursor.get(to) ?? 0;
      rightCursor.set(to, (rightCursor.get(to) ?? 0) + band.value * scale);
    }
  }
  const targetColor: Record<string, string> = {
    "Helse, skole og barnehage": "var(--bi-primary-60)",
    "Sikkerhet og beredskap": "var(--bi-primary-40)",
    "Juss, skatt og eiendom": "var(--bi-neutral-40)",
  };
  const leftColor = (name: string) => {
    if (name === publicSector || name.startsWith("Strategi")) return "var(--bi-primary-60)";
    if (name === noOldArea) return "var(--bi-primary-40)";
    if (/Finans|Eiendom|Juss/.test(name)) return "var(--bi-neutral-40)";
    return ["var(--bi-primary-60)", "var(--bi-primary-40)", "var(--bi-primary-50)"][left.indexOf(name) % 3];
  };

  return (
    <svg viewBox={`-240 -10 ${width + 480} ${height + 20}`} role="img" aria-label="Fra Offentlig sektor og andre fagområder til helse, sikkerhet og juss" style={{ width: "100%", height: "auto" }}>
      {bands.map((band) => {
        const h = band.value * scale;
        const x0 = nodeWidth;
        const x1 = width - nodeWidth;
        const c = (x1 - x0) / 2;
        const path = `M ${x0} ${band.y0} C ${x0 + c} ${band.y0} ${x1 - c} ${band.y1} ${x1} ${band.y1} L ${x1} ${band.y1 + h} C ${x1 - c} ${band.y1 + h} ${x0 + c} ${band.y0 + h} ${x0} ${band.y0 + h} Z`;
        return (
          <path key={`${band.from}|${band.to}`} d={path} fill={targetColor[band.to]} fillOpacity={0.5}>
            <title>{`${band.from} → ${band.to}: ${Math.round(band.value * 10) / 10}`}</title>
          </path>
        );
      })}
      {left.map((name) => {
        const y = leftY.get(name) ?? 0;
        const h = leftSize(name);
        return (
          <g key={name}>
            <rect x={0} y={y} width={nodeWidth} height={h} fill={leftColor(name)} />
            <text x={-8} y={y + h / 2} textAnchor="end" dominantBaseline="middle" fontSize="12" fill="#222d38">
              {wrapLabel(shortOldName(name), 30).map((line, lineIndex, all) => (
                <tspan key={line} x={-8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      {targets.map((name) => {
        const y = rightY.get(name) ?? 0;
        const h = rightSize(name);
        return (
          <g key={name}>
            <rect x={width - nodeWidth} y={y} width={nodeWidth} height={h} fill={targetColor[name]} />
            <text x={width + 8} y={y + h / 2} textAnchor="start" dominantBaseline="middle" fontSize="12" fill="#222d38">
              {wrapLabel(areaShortName[name] ?? name, 30).map((line, lineIndex, all) => (
                <tspan key={line} x={width + 8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LedelseSankey() {
  const { after, extras } = beforeAfter;
  const width = 400;
  const nodeWidth = 14;
  const gap = 9;
  const scale = 4;
  const minNode = 28;
  const main = after.get("Ledelse og strategi")?.count ?? 0;
  const sources = [
    { key: "Ledelse og strategi", label: "Ledelse og strategi som hovedfagområde", value: main },
    ...[...(extras.get("Ledelse og strategi") ?? [])].sort((x, y) => y[1] - x[1]).map(([area, value]) => ({ key: area, label: `Ekstra fra ${areaShortName[area] ?? area}`, value })),
  ];
  const total = sources.reduce((sum, source) => sum + source.value, 0);
  const sizeOf = (value: number) => Math.max(value * scale, minNode);
  const leftHeight = sources.reduce((sum, source) => sum + sizeOf(source.value), 0) + gap * (sources.length - 1);
  const rightHeight = total * scale;
  const height = Math.max(leftHeight, rightHeight);
  const colors = blueShades;
  const rightY = (height - rightHeight) / 2;
  let leftCursor = (height - leftHeight) / 2;
  let rightCursor = rightY;
  const nodes = sources.map((source, index) => {
    const size = sizeOf(source.value);
    const bandHeight = source.value * scale;
    const node = { ...source, color: colors[index % colors.length], y: leftCursor, size, y0: leftCursor + (size - bandHeight) / 2, y1: rightCursor, bandHeight };
    leftCursor += size + gap;
    rightCursor += bandHeight;
    return node;
  });

  return (
    <svg viewBox={`-240 -10 ${width + 400} ${height + 20}`} role="img" aria-label="Studier og kurs i Ledelse og strategi, fordelt på hovedfagområde" style={{ width: "100%", height: "auto" }}>
      {nodes.map((node) => {
        const x0 = nodeWidth;
        const x1 = width - nodeWidth;
        const c = (x1 - x0) / 2;
        const path = `M ${x0} ${node.y0} C ${x0 + c} ${node.y0} ${x1 - c} ${node.y1} ${x1} ${node.y1} L ${x1} ${node.y1 + node.bandHeight} C ${x1 - c} ${node.y1 + node.bandHeight} ${x0 + c} ${node.y0 + node.bandHeight} ${x0} ${node.y0 + node.bandHeight} Z`;
        return (
          <path key={node.key} d={path} fill={node.color} fillOpacity={0.5}>
            <title>{`${node.label}: ${node.value}`}</title>
          </path>
        );
      })}
      {nodes.map((node) => (
        <g key={node.key}>
          <rect x={0} y={node.y} width={nodeWidth} height={node.size} fill={node.color} />
          <text x={-8} y={node.y + node.size / 2} textAnchor="end" dominantBaseline="middle" fontSize="12" fill="#222d38">
            {wrapLabel(node.label, 30).map((line, lineIndex, all) => (
              <tspan key={line} x={-8} dy={lineIndex === 0 ? `${-(all.length - 1) * 0.6}em` : "1.2em"}>
                {line}
                {lineIndex === all.length - 1 && <tspan fontWeight="700"> {node.value}</tspan>}
              </tspan>
            ))}
          </text>
        </g>
      ))}
      <rect x={width - nodeWidth} y={rightY} width={nodeWidth} height={rightHeight} fill="var(--bi-primary-90)" />
      <text x={width + 8} y={rightY + rightHeight / 2} dominantBaseline="middle" fontSize="12" fill="#222d38">
        Ledelse og strategi <tspan fontWeight="700">{total}</tspan>
      </text>
    </svg>
  );
}

type BeforeAfterExample = { title: string; level: string; statuses?: Status[] };

const beforeAfterExamples: BeforeAfterExample[] = [
  { title: "Juss for ledere", level: "Masterkurs" },
  { title: "Effektive team", level: "Bachelorkurs" },
  { title: "Helseledelse", level: "Masterkurs" },
];

function BeforeAfterExamples({ examples = beforeAfterExamples, showLocations = false }: { examples?: BeforeAfterExample[]; showLocations?: boolean }) {
  const normalizeTitle = (text: string) => text.replace(/\u00ad|\(-\)/g, "");
  const locationBadge = (primary: boolean) => (
    <span
      style={{
        flex: "0 0 auto",
        padding: "2px 8px",
        borderRadius: 10,
        fontSize: "0.75rem",
        fontWeight: 600,
        whiteSpace: "nowrap",
        background: primary ? "var(--bi-primary-60)" : "var(--bi-basic-white)",
        color: primary ? "var(--bi-basic-white)" : "var(--bi-color-neutral-text-secondary)",
        border: primary ? "1px solid var(--bi-primary-60)" : "1px dashed var(--bi-neutral-40)",
      }}
    >
      {primary ? "Hovedfagområde" : "Vises også her"}
    </span>
  );
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${showLocations ? 270 : 300}px, 1fr))`, gap: 16, margin: "0 0 20px" }}>
        {examples.map(({ title, level, statuses }) => {
          const row = summaryRows.find((candidate) => normalizeTitle(candidate[2]) === title && candidate[3] === level);
          if (!row) return null;
          const previous = row[4].split("; ").filter((p) => p !== "–");
          const entries = row[6].split("; ");
          return (
            <div key={`${title}|${level}`} style={{ background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: 8, padding: 16 }}>
              {statuses && (
                <div style={{ marginBottom: 10, display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {statuses.map((status) => (
                    <StatusBadge key={status} status={status} wide card />
                  ))}
                </div>
              )}
              <div style={{ fontWeight: 700 }}>{title}</div>
              <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem", marginBottom: 10 }}>{level}</div>
              <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem", marginBottom: 4 }}>
                Før: {previous.length > 1 ? `${previous.length} fagområder uten prioritet` : previous.length === 1 ? "1 fagområde" : "manglet fagområde"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                {previous.length ? previous.map((name) => <AreaPill key={name} label={shortOldName(name)} kind={oldAreaCatalog[name]?.kind === "removed" ? "removed" : "old"} />) : <AreaPill label="Manglet fagområde" kind="added" />}
              </div>
              <div style={{ color: "var(--bi-color-primary-text-accent)", fontSize: "0.8125rem", fontWeight: 600, marginBottom: showLocations ? 8 : 4 }}>
                {showLocations
                  ? `Nå: finnes i ${entries.length} lister`
                  : `Nå: 1 hovedfagområde${entries.length > 1 ? ` + ${new Set(entries.slice(1).map((entry) => entry.split(" › ")[0])).size} ekstra` : ""}`}
              </div>
              {showLocations ? (
                <div style={{ display: "grid", gap: 8 }}>
                  {entries.map((entry, index) => {
                    const [entryAreaName, entrySub] = entry.split(" › ");
                    return (
                      <div
                        key={entry}
                        style={{
                          display: "grid",
                          gap: 6,
                          justifyItems: "start",
                          padding: "8px 10px 8px 22px",
                          borderRadius: 6,
                          background: index === 0 ? "var(--bi-primary-5)" : "var(--bi-color-primary-background)",
                          border: index === 0 ? "1px solid var(--bi-primary-20)" : "1px dashed var(--bi-neutral-40)",
                        }}
                      >
                        {locationBadge(index === 0)}
                        <div style={{ paddingLeft: index === 0 ? 12 : 0 }}>
                          <AreaWithSubcategory area={entryAreaName} subcategory={entrySub} muted={index > 0} wrap lineColor={index === 0 ? "var(--bi-primary-50)" : "#9fb0c2"} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                entries.map((entry, index) => {
                  const [entryAreaName, entrySub] = entry.split(" › ");
                  return (
                    <div key={entry} style={{ position: "relative", marginBottom: 8, paddingLeft: 0 }}>
                      <AreaWithSubcategory area={entryAreaName} subcategory={entrySub} muted={index > 0} />
                    </div>
                  );
                })
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

function beforeAfterScale() {
  const { before, after, extras } = beforeAfter;
  const total = summaryRows.length;
  const extraTotal = (area: string) => [...(extras.get(area)?.values() ?? [])].reduce((sum, value) => sum + value, 0);
  const maxCount = Math.max(...[...before.values()].map((v) => v.count), ...[...after.values()].map((v) => v.count), ...[...after.entries()].map(([area, value]) => value.count + extraTotal(area)));
  const percent = (value: number) => `${Math.round((value / total) * 100)} %`;
  return { total, extraTotal, maxCount, percent };
}

/** Fordeling av hovedfagområder per studienivå som matrise: fagområdene som rader og nivågruppene som kolonner, med fargeintensitet etter andel av gruppen. */
function LevelDistribution() {
  const [view, setView] = useState<"count" | "percent">("count");
  const rowsByArea = [...areaTree].sort((x, y) => y.main - x.main || x.area.localeCompare(y.area, "nb"));
  const shareOf = (area: string, group: (typeof levelTrees)[number]) => (group.tree.find((item) => item.area === area)?.main ?? 0) / Math.max(group.count, 1);
  const maxShare = Math.max(...rowsByArea.flatMap(({ area }) => levelTrees.map((group) => shareOf(area, group))), 1e-9);
  const columns = `minmax(190px, 1.5fr) repeat(${levelTrees.length}, minmax(0, 1fr))`;
  const cellBase = { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 34, borderRadius: 6, fontSize: "0.875rem", fontVariantNumeric: "tabular-nums" } as const;
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Button size="medium" variant={view === "count" ? "filled" : "outlined"} aria-pressed={view === "count"} onClick={() => setView("count")}>
            Antall
          </Button>
          <Button size="medium" variant={view === "percent" ? "filled" : "outlined"} aria-pressed={view === "percent"} onClick={() => setView("percent")}>
            Prosent
          </Button>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>
          Andel av gruppen
          <span style={{ width: 90, height: 10, borderRadius: 5, background: "linear-gradient(90deg, rgba(11, 77, 180, 0.08), rgba(11, 77, 180, 1))", border: "1px solid var(--bi-color-primary-stroke-subtle)" }} />
          mer
        </span>
      </div>
      <div role="table" aria-label="Fordeling av hovedfagområder per nivå" style={{ display: "grid", gridTemplateColumns: columns, gap: 3, alignItems: "stretch" }}>
        <div />
        {levelTrees.map(({ key, label, count }) => (
          <div key={key} style={{ padding: "0 4px 6px", textAlign: "center", fontSize: "0.8125rem", lineHeight: 1.25, color: "var(--bi-color-neutral-text)" }}>
            <div style={{ fontWeight: 700, color: "var(--bi-color-primary-text-accent)" }}>{label}</div>
            <div style={{ color: "var(--bi-color-neutral-text-secondary)" }}>{count}</div>
          </div>
        ))}
        {rowsByArea.map(({ area }) => (
          <Fragment key={area}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.875rem", minWidth: 0 }}>
              <AreaIcon area={area} height="0.95em" />
              <span>{area}</span>
            </div>
            {levelTrees.map((group) => {
              const main = group.tree.find((item) => item.area === area)?.main ?? 0;
              const share = shareOf(area, group);
              const alpha = main === 0 ? 0 : 0.08 + 0.92 * (share / maxShare);
              const percent = `${Math.round(share * 100)} %`;
              return (
                <div
                  key={group.key}
                  title={`${area}, ${group.label}: ${main} av ${group.count} (${percent})`}
                  style={{ ...cellBase, background: main === 0 ? "var(--bi-color-primary-background)" : `rgba(11, 77, 180, ${alpha.toFixed(2)})`, color: alpha > 0.5 ? "var(--bi-basic-white)" : main === 0 ? "var(--bi-color-neutral-text-secondary)" : "var(--bi-color-neutral-text)", fontWeight: alpha > 0.5 ? 700 : 500 }}
                >
                  {main === 0 ? "–" : view === "count" ? main : percent}
                </div>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/** Studier og kurs som retter seg mot en bestemt bransje. Hver bransje er en akkordeon som viser fagområdene og listen over studier og kurs når den åpnes. */
function IndustryDistribution() {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const toggle = (industry: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(industry)) next.add(industry);
      return next;
    });
  const largest = industryGroups[0]?.list.length ?? 1;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageScale = useContext(StageScaleContext);
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);
  const showTip = (text: string) => (event: React.MouseEvent) => {
    const root = rootRef.current?.getBoundingClientRect();
    if (!root) return;
    setTip({ text, x: (event.clientX - root.left) / stageScale, y: (event.clientY - root.top) / stageScale });
  };
  return (
    <div ref={rootRef} style={{ position: "relative" }}>
      <style>{`
        .area-accordion-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 260ms ease; }
        .area-accordion-panel[data-open="true"] { grid-template-rows: 1fr; }
        @media (prefers-reduced-motion: reduce) { .area-accordion-panel { transition: none; } }
      `}</style>
      <p style={{ margin: "0 0 16px", color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Studier og kurs som retter seg mot en bestemt bransje. Bransjen er avledet av nettadressen (bransjeprogram og målgruppeprogram
        på bi.no), tittelen og beskrivelsen, ikke fra et eget bransjefelt hos BI. Studier uten tydelig bransje er ikke med. Åpne en bransje for å se studiene og kursene.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 6, padding: "0 8px" }}>
        {industryGroups.map(({ industry, list }) => {
          const isOpen = open.has(industry);
          const byArea = [...new Set(list.map((row) => row[0]))]
            .map((area) => ({ area, rows: list.filter((row) => row[0] === area).sort((a, b) => a[2].localeCompare(b[2], "nb")) }))
            .sort((a, b) => b.rows.length - a.rows.length || a.area.localeCompare(b.area, "nb"));
          return (
            <div key={industry} style={{ display: "grid", gap: 6 }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(industry)}
                style={{ ...optionStyle("idle", isOpen), ...(isOpen ? { padding: "6px 13px" } : {}), width: "100%", boxSizing: "border-box", fontSize: "1rem", gap: 12 }}
              >
                <span style={{ flex: "0 0 320px", minWidth: 0, fontWeight: 600 }}>{industry}</span>
                <span style={{ flex: "0 0 70px", display: "flex", fontWeight: 700 }}>
                  <span style={{ flex: "0 0 24px", textAlign: "right" }}>{list.length}</span>
                </span>
                <div style={{ flex: "1 1 0", minWidth: 0 }}>
                  <div style={{ display: "flex", width: `${(list.length / largest) * 100}%`, height: 18, borderRadius: 9, overflow: "hidden" }}>
                    {byArea.map(({ area, rows: areaList }, index) => (
                      <div
                        key={area}
                        onMouseEnter={showTip(`${area}: ${areaList.length}`)}
                        onMouseMove={showTip(`${area}: ${areaList.length}`)}
                        onMouseLeave={() => setTip(null)}
                        style={{ flex: `${areaList.length} 1 0`, minWidth: 3, background: overlapColor(area), boxShadow: hairline(overlapColor(area)), borderRight: index < byArea.length - 1 ? "2px solid var(--bi-basic-white)" : undefined }}
                      />
                    ))}
                  </div>
                </div>
                <span style={{ display: "flex", transform: isOpen ? "rotate(90deg)" : undefined, transition: "transform 100ms ease" }}>
                  <ChevronRightIcon aria-hidden="true" />
                </span>
              </button>
              <div className="area-accordion-panel" data-open={isOpen} inert={!isOpen} aria-hidden={!isOpen}>
                <div style={{ overflow: "hidden", minHeight: 0 }}>
                  <div style={{ display: "grid", gap: 14, padding: "8px 0 12px 20px" }}>
                    {byArea.map(({ area, rows: areaList }) => (
                      <div key={area} style={{ borderLeft: `4px solid ${overlapColor(area)}`, paddingLeft: 12 }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                          <strong>{area}</strong>
                          <span style={{ color: "var(--bi-color-neutral-text-secondary)" }}>{areaList.length}</span>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: 18, color: "var(--bi-color-neutral-text)" }}>
                          {areaList.map((row) => (
                            <li key={`${row[2]}-${row[3]}`}>
                              {row[2]} <span style={{ color: "var(--bi-color-neutral-text-secondary)" }}>({row[3]})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {tip && (
        <div
          role="tooltip"
          style={{
            position: "absolute",
            left: tip.x,
            top: tip.y - 12,
            transform: "translate(-50%, -100%)",
            padding: "4px 10px",
            borderRadius: 6,
            background: "var(--bi-neutral-90)",
            color: "var(--bi-basic-white)",
            fontSize: "0.8125rem",
            fontWeight: 600,
            lineHeight: 1.3,
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

/** Gjennomsnittet vises med ett desimal og norsk komma. */
const formatAverage = (value: number) => value.toLocaleString("nb-NO", { maximumFractionDigits: 1 });

/** Fordeling av fagområdene eller underkategoriene: enten hvor mye over eller under gjennomsnittet hver ligger, eller totalt antall studier og kurs (hoved og ekstra). */
function DistributionSlide({ level }: { level: "areas" | "subs" }) {
  const [view, setView] = useState<"average" | "total">("total");
  const rootRef = useRef<HTMLDivElement>(null);
  const stageScale = useContext(StageScaleContext);
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);
  const showTip = (text: string) => (event: React.MouseEvent) => {
    const root = rootRef.current?.getBoundingClientRect();
    if (!root) return;
    setTip({ text, x: (event.clientX - root.left) / stageScale, y: (event.clientY - root.top) / stageScale });
  };
  type DeviationItem = { key: string; label: string; area: string; value: number; extra: number };
  const areaItems: DeviationItem[] = areaTree.map(({ area, main, extra }) => ({ key: area, label: area, area, value: main, extra }));
  const subItems: DeviationItem[] = areaTree.flatMap(({ area, subs }) =>
    subs.map(([name, count]) => ({ key: `${area}|${name}`, label: name, area, value: count.main, extra: count.extra })).filter((sub) => sub.value + sub.extra > 0),
  );
  const average = (items: DeviationItem[]) => items.reduce((sum, item) => sum + item.value, 0) / items.length;
  /** Samme rekkefølge som i «Fordeling totalt»: størst totalt (hoved og ekstra) først. */
  const byDeviation = (items: DeviationItem[]) => [...items].sort((x, y) => y.value + y.extra - (x.value + x.extra) || x.label.localeCompare(y.label, "nb"));
  const signed = (diff: number) => (Math.round(diff) === 0 ? "0" : `${diff > 0 ? "+" : "−"}${Math.abs(Math.round(diff))}`);

  const zeroShare = 0.3;
  /** Andel av sporet per studie eller kurs. Verdiene i gjennomsnittsdelen avgjør skalaen. Nullinjen står likt for fagområder og underkategorier, men hvert nivå har egen skala. */
  const unitShare = (items: DeviationItem[], avg: number) => {
    const reach = (item: DeviationItem) => Math.abs(item.value - avg);
    const positive = Math.max(...items.filter((item) => item.value >= avg).map(reach), 1e-9);
    const negative = Math.max(...items.filter((item) => item.value < avg).map(reach), 1e-9);
    return Math.min(zeroShare / negative, (1 - zeroShare) / positive);
  };
  const subRowStyle = { display: "flex", alignItems: "center", gap: 12, width: "100%", boxSizing: "border-box", minHeight: 28, padding: "2px 12px 2px 8px", fontSize: "0.9375rem", color: "var(--bi-color-neutral-text)" } as const;
  const extraColor = treeColors.extraArea;

  /** Tallene først: avvik fra snittet for hovedplasseringene, eller antall hoved og ekstra totalt. Samme plass og bredde i begge visninger. */
  const numbers = (item: DeviationItem, avg: number, bold: boolean) =>
    view === "total" ? (
      <TreeNumbers main={item.value} extra={item.extra} bold={bold} />
    ) : (
      <span style={{ flex: "0 0 70px", display: "flex", gap: 6, fontWeight: bold ? 700 : 400 }}>
        <span style={{ flex: "0 0 30px", textAlign: "right" }}>{signed(item.value - avg)}</span>
      </span>
    );

  /** Totalt: hoved og ekstra etter hverandre fra venstre, med felles skala for alle rader. */
  const totalBar = (item: DeviationItem, scaleMax: number, height: number) => {
    const segments = [
      { key: "main", value: item.value, color: treeColors.mainArea, title: `${item.label}: ${item.value} som hovedplassering` },
      { key: "extra", value: item.extra, color: extraColor, title: `${item.label}: ${item.extra} som ekstra plassering` },
    ].filter((segment) => segment.value > 0);
    const total = item.value + item.extra;
    return (
      <div style={{ position: "relative", flex: "1 1 0", minWidth: 0, height }}>
        <div style={{ display: "flex", width: `${(total / scaleMax) * 100}%`, height: "100%", borderRadius: height / 2, overflow: "hidden" }}>
          {segments.map((segment, index) => (
            <div
              key={segment.key}
              onMouseEnter={showTip(segment.title)}
              onMouseMove={showTip(segment.title)}
              onMouseLeave={() => setTip(null)}
              style={{ flex: `${segment.value} 1 0`, minWidth: 3, background: segment.color, boxShadow: hairline(segment.color), boxSizing: "border-box", borderRight: index < segments.length - 1 ? "2px solid var(--bi-basic-white)" : undefined }}
            />
          ))}
        </div>
      </div>
    );
  };

  /** Liggende søyle med nullinje: mot høyre er over snittet, mot venstre under snittet. Verdien er hovedplasseringer for fagområdene og hoved og ekstra samlet for underkategoriene. Bare den ytre enden er buet. */
  const bar = (item: DeviationItem, avg: number, share: number, height: number) => {
    const diff = item.value - avg;
    const size = Math.abs(diff) * share * 100;
    const title = `${item.label}: ${item.value} ${areaLevel ? "som hovedplassering" : "som hoved og ekstra"}, ${formatAverage(Math.abs(diff))} ${diff >= 0 ? "over" : "under"} snittet (${formatAverage(avg)})`;
    return (
      <div data-deviation-track="" style={{ position: "relative", flex: "1 1 0", minWidth: 0, height }}>
        {size > 0 && (
          <div
            onMouseEnter={showTip(title)}
            onMouseMove={showTip(title)}
            onMouseLeave={() => setTip(null)}
            style={{
              position: "absolute",
              left: `${diff >= 0 ? zeroShare * 100 : zeroShare * 100 - size}%`,
              width: `${size}%`,
              minWidth: 3,
              top: 0,
              bottom: 0,
              background: treeColors.mainArea,
              boxShadow: hairline(treeColors.mainArea),
              borderRadius: diff >= 0 ? `0 ${height / 2}px ${height / 2}px 0` : `${height / 2}px 0 0 ${height / 2}px`,
            }}
          />
        )}
      </div>
    );
  };
  const areaLevel = level === "areas";
  const items = areaLevel ? areaItems : subItems;
  /** Gjennomsnittsdelen teller bare hovedplasseringer for fagområdene, men hoved og ekstra samlet for underkategoriene. */
  const metric = (item: DeviationItem): DeviationItem => (areaLevel ? item : { ...item, value: item.value + item.extra, extra: 0 });
  const levelAverage = average(items.map(metric));
  const share = unitShare(items.map(metric), levelAverage);
  const scaleMax = Math.max(...items.map((item) => item.value + item.extra));
  /** Én felles gjennomsnittslinje på tvers av alle radene, plassert etter første søylespor (alle spor står likt). */
  const listRef = useRef<HTMLDivElement>(null);
  const [zeroX, setZeroX] = useState<number | null>(null);
  useEffect(() => {
    const list = listRef.current;
    if (view !== "average" || !list) {
      setZeroX(null);
      return;
    }
    const measure = () => {
      const track = list.querySelector("[data-deviation-track]")?.getBoundingClientRect();
      if (track) setZeroX((track.left - list.getBoundingClientRect().left + track.width * zeroShare) / stageScale);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [view, level, stageScale]);
  /** Størst først. Underkategoriene står gruppert under sitt fagområde, med fagområdene størst først. */
  const groups = areaLevel
    ? [{ area: "", items: byDeviation(areaItems) }]
    : byDeviation(areaItems).map((area) => ({ area: area.label, items: byDeviation(subItems.filter((sub) => sub.area === area.label)) }));
  const areaRowStyle = { display: "flex", alignItems: "center", gap: 12, width: "100%", boxSizing: "border-box", padding: "8px 14px", fontSize: "1rem", background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: 8 } as const;
  const legendItem = (swatch: React.ReactNode, label: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      {swatch}
      {label}
    </span>
  );
  const square = (color: string) => <span style={{ width: 9, height: 9, borderRadius: 2, background: color }} />;
  return (
    <div ref={rootRef} style={{ position: "relative" }}>
      <div style={{ display: "flex", gap: 8, margin: "0 0 16px" }}>
        <Button size="medium" variant={view === "total" ? "filled" : "outlined"} aria-pressed={view === "total"} onClick={() => setView("total")}>
          Totalt
        </Button>
        <Button size="medium" variant={view === "average" ? "filled" : "outlined"} aria-pressed={view === "average"} onClick={() => setView("average")}>
          Gjennomsnitt
        </Button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 16px", margin: "0 0 16px", padding: "0 8px", fontSize: "0.8125rem", color: "var(--bi-color-neutral-text)" }}>
        {view === "average" ? (
          legendItem(square(treeColors.mainArea), areaLevel ? "Hovedplassering: avvik fra snittet" : "Hoved og ekstra samlet: avvik fra snittet")
        ) : (
          <>
            {legendItem(square(treeColors.mainArea), "Hovedplassering")}
            {legendItem(square(treeColors.extraArea), "Ekstra plassering")}
          </>
        )}
        {view === "average" && legendItem(<span style={{ width: 2, height: 12, background: "var(--bi-color-neutral-text-secondary)" }} />, `Gjennomsnitt: ${formatAverage(levelAverage)}`)}
      </div>
      <div ref={listRef} style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 6, padding: "0 8px" }}>
        {zeroX !== null && (
          <div aria-hidden="true" style={{ position: "absolute", left: zeroX - 1, top: 0, bottom: 0, width: 2, background: "var(--bi-color-neutral-text-secondary)", pointerEvents: "none", zIndex: 1 }} />
        )}
        {groups.map((group) => (
          <div key={group.area || "areas"} style={{ display: "grid", gap: areaLevel ? 6 : 2 }}>
            {!areaLevel && (
              <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 8, margin: "10px 0 2px", padding: "4px 8px", borderRadius: 4, background: "var(--bi-primary-5)", color: "var(--bi-color-primary-text-accent)", fontWeight: 700, fontSize: "0.9375rem" }}>
                <AreaIcon area={group.area} height="0.95em" />
                {group.area}
              </div>
            )}
            {group.items.map((item) => (
              <div key={item.key} style={areaLevel ? areaRowStyle : subRowStyle}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10, flex: `0 0 ${areaLevel ? 340 : 300}px`, minWidth: 0, fontWeight: areaLevel ? 600 : 400 }}>
                  {areaLevel && <AreaIcon area={item.label} height="0.95em" />}
                  {item.label}
                </span>
                {numbers(view === "average" ? metric(item) : item, levelAverage, areaLevel)}
                {view === "total" ? totalBar(item, scaleMax, areaLevel ? 18 : 12) : bar(metric(item), levelAverage, share, areaLevel ? 18 : 12)}
              </div>
            ))}
          </div>
        ))}
      </div>
      {tip && (
        <div
          role="tooltip"
          style={{
            position: "absolute",
            left: tip.x,
            top: tip.y - 12,
            transform: "translate(-50%, -100%)",
            padding: "4px 10px",
            borderRadius: 6,
            background: "var(--bi-neutral-90)",
            color: "var(--bi-basic-white)",
            fontSize: "0.8125rem",
            fontWeight: 600,
            lineHeight: 1.3,
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

const labelled = (label: string, content: React.ReactNode) => (
  <div style={{ display: "grid", gridTemplateColumns: "34px minmax(0, 1fr)", gap: 8, alignItems: "start", fontSize: "0.8125rem" }}>
    <span style={{ color: "var(--bi-color-neutral-text-secondary)", lineHeight: "14px" }}>{label}</span>
    {content}
  </div>
);

type BarSegment = { key: string; value: number; color: string; label: string; legend?: string };

const segmentBar = (segments: BarSegment[], widthPercent = 100) => (
  <div style={{ display: "flex", width: `${widthPercent}%`, height: 14, borderRadius: 7, overflow: "hidden", background: "var(--bi-color-primary-stroke-subtle)" }}>
    {segments
      .filter((segment) => segment.value > 0)
      .map((segment, index, visible) => (
        <div
          key={segment.key}
          title={`${segment.label}: ${segment.value}`}
          style={{ flex: segment.value, background: segment.color, boxShadow: hairline(segment.color), borderRight: index < visible.length - 1 ? "2px solid var(--bi-basic-white)" : undefined }}
        />
      ))}
  </div>
);

const legendList = (items: { label: string; value: number; color: string }[]) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: "0.8125rem" }}>
    {items.map((item, index) => (
      <span key={index} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
        <span style={{ width: 9, height: 9, borderRadius: 2, background: item.color, boxShadow: hairline(item.color) }} />
        <span style={{ color: "var(--bi-color-neutral-text)" }}>{item.label.charAt(0).toUpperCase() + item.label.slice(1)}</span>
        <span style={{ fontWeight: 700, color: "var(--bi-color-neutral-text)" }}>{item.value}</span>
      </span>
    ))}
  </div>
);

const barWithLegend = (segments: BarSegment[], widthPercent = 100) => (
  <div style={{ display: "grid", gap: 6 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: `calc((100% - 40px) * ${widthPercent / 100})` }}>{segmentBar(segments)}</div>
      <span style={{ flex: "0 0 32px", fontWeight: 700, lineHeight: "14px" }}>{segments.reduce((sum, segment) => sum + segment.value, 0)}</span>
    </div>
    {legendList(segments.map((segment) => ({ label: segment.legend ?? segment.label, value: segment.value, color: segment.color })))}
  </div>
);

const barWithNumber = (segment: BarSegment, widthPercent: number) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ width: `calc((100% - 40px) * ${widthPercent / 100})` }}>{segmentBar([segment])}</div>
    <span style={{ flex: "0 0 32px", fontWeight: 700, lineHeight: "14px" }}>{segment.value}</span>
  </div>
);

/** Før ble fagområder delt ut ujevnt (ingen for noen, mange for andre). Her vises hvordan hovedfagområde og ekstra fagområder gir både presisjon og bredde. */
function ConsistentCategorisationSlide() {
  const previousCount = (row: Row) => row[4].split("; ").filter((area) => area !== "–").length;
  const countBy = (counter: (row: Row) => number) => {
    const counts = new Map<number, number>();
    summaryRows.forEach((row) => counts.set(counter(row), (counts.get(counter(row)) ?? 0) + 1));
    return [...counts].sort((a, b) => a[0] - b[0]);
  };
  const beforeCounts = countBy(previousCount);
  const afterCounts = countBy((row) => row[6].split("; ").length - 1);
  const numberWords = ["ingen", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti"];
  const numberWord = (n: number) => numberWords[n] ?? String(n);
  const beforeColors = ["#c8d1db", "#0b4db4", "#6196f4", "#9ec0f1", "#f2b84b", "#e07b39", "#b5472f", "#7a2e5f"];
  const afterColors = ["#0b4db4", "#6196f4", "#9ec0f1", "#c5d9f7", "#f2b84b", "#e07b39", "#b5472f", "#7a2e5f"];
  const mostBefore = Math.max(...summaryRows.map(previousCount));
  const missingExample = summaryRows.find((row) => row[2] === "Personvern og GDPR" && row[3] === "Bachelor");
  const manyExample = summaryRows.find((row) => row[2] === "Business" && row[3] === "Master");
  const exampleCard = (heading: string, why: string, row: Row | undefined) => {
    if (!row) return null;
    const olds = row[4].split("; ").filter((area) => area !== "–");
    return (
      <div style={{ display: "grid", gap: 12, padding: 16, background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: "var(--bi-radius-large)", alignContent: "start" }}>
        <div>
          <div style={{ fontWeight: 700 }}>{heading}</div>
          <div style={{ marginTop: 2, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.875rem" }}>«{row[2]}», {row[3].toLowerCase()}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 44px minmax(0, 1.4fr)", columnGap: 8, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
            <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>Før</div>
            {olds.length === 0 ? <AreaPill label="Ingen fagområde" kind="old" /> : olds.map((area) => <AreaPill key={area} label={shortOldName(area)} kind="old" />)}
          </div>
          <div style={{ paddingTop: 24 }}>
            <ChangeArrow />
          </div>
          <div style={{ display: "grid", gap: 4 }}>
            <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>Nå</div>
            {row[6].split("; ").map((entry, index) => {
              const [area, sub] = entry.split(" › ");
              return (
                <div key={entry} style={{ paddingLeft: index === 0 ? 12 : 0 }}>
                  <AreaWithSubcategory area={area} subcategory={sub} muted={index > 0} />
                </div>
              );
            })}
          </div>
        </div>
        <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{why}</p>
      </div>
    );
  };
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 820 }}>
      <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Før fantes det ingen felles regel for hvor mange fagområder et studie eller kurs skulle ha. Noen fikk ingen eller bare ett som ikke passet, for å holde fagområdene spisse. Andre fikk mange (opptil {mostBefore}), for å
        finnes overalt. Det ga inkonsekvent kategorisering. Nå bør alle få ett hovedfagområde med underkategori, så de blir spisse, og ekstra fagområder kan legges til for bredden.
      </p>
      {labelled(
        "Før",
        barWithLegend(
          beforeCounts.map(([n, value]) => ({
            key: String(n),
            value,
            color: beforeColors[n] ?? beforeColors[beforeColors.length - 1],
            label: n === 0 ? "Ingen fagområde" : n === 1 ? "Ett fagområde" : `${numberWord(n)[0].toUpperCase()}${numberWord(n).slice(1)} fagområder`,
            legend: n === 0 ? "ingen fagområde" : n === 1 ? "ett fagområde" : `${numberWord(n)} fagområder`,
          })),
        ),
      )}
      {labelled(
        "Nå",
        barWithLegend(
          afterCounts.map(([n, value]) => ({
            key: String(n),
            value,
            color: afterColors[n] ?? afterColors[afterColors.length - 1],
            label: n === 0 ? "Bare hovedfagområde" : `Hoved + ${numberWord(n)} ekstra`,
            legend: n === 0 ? "bare hovedfagområde" : `hoved + ${numberWord(n)} ekstra`,
          })),
        ),
      )}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, marginTop: 4 }}>
        {exampleCard("For få: ett fagområde som ikke passet", "Hadde bare Finans, økonomi og styring, selv om temaet er juss og personvern. Nå bør det få riktig hovedfagområde, og KI som ekstra, begge med underkategori.", missingExample)}
        {exampleCard("For mange: delt ut overalt", "Ble delt ut til alle fagområder så det skulle finnes overalt. Nå bør det være Finans som hovedfagområde og Ledelse som ekstra. Resten kommer som tillegg gjennom hvilken major man velger.", manyExample)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        <div style={{ padding: "10px 14px", background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", borderRadius: "var(--bi-radius-large)" }}>
          <strong>Spiss:</strong> ett hovedfagområde og én underkategori sier hva studiet eller kurset først og fremst handler om.
        </div>
        <div style={{ padding: "10px 14px", background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", borderRadius: "var(--bi-radius-large)" }}>
          <strong>Bredt:</strong> ekstra fagområder med egne underkategorier gjør at det kan finnes der det også er relevant.
        </div>
      </div>
    </div>
  );
}

/** Siste kort i hver forklaringsseksjon: kort oppsummering av argumentet i hvert av kortene foran. */
function SectionSummary({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 820 }}>
      {items.map(({ title, text }, index) => (
        <div key={title} style={{ display: "grid", gridTemplateColumns: "28px minmax(0, 1fr)", gap: 12, alignItems: "start" }}>
          <span
            aria-hidden="true"
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: "var(--bi-primary-5)", color: "var(--bi-color-primary-text-accent)", fontWeight: 700, fontSize: "0.875rem" }}
          >
            {index + 1}
          </span>
          <div>
            <div style={{ fontWeight: 700 }}>{title}</div>
            <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Utfordringene med dagens fagområder på bi.no, delt i tre kort med illustrasjoner. Tallene kommer fra studiene og kursene i oppsummeringen. */
const challengeSizes = [...beforeAfter.before]
  .filter(([name]) => name !== noOldArea)
  .map(([, value]) => value.count)
  .sort((a, b) => b - a);

/** Reell størrelse på fagområdene: studier og kurs som manglet fagområde eller hadde for få, regnet med der de bør ligge (hoved og ekstra). */
const challengeRealSizes = [...beforeAfter.after]
  .map(([name, value]) => value.count + [...(beforeAfter.extras.get(name)?.values() ?? [])].reduce((sum, count) => sum + count, 0))
  .sort((a, b) => b - a);

/** Viser bare én av utfordringene som et eget kort. Tittelen står i kortoverskriften. */
const singleStep = (kit: ReturnType<typeof createStepKit>, only: number) => (number: number, _title: string, text: string, visual: React.ReactNode, _options?: { first?: boolean; last?: boolean }) =>
  number === only ? kit.step(number, "", text, visual, { first: true, last: true }) : null;

function ChallengesStructureSlide({ only }: { only: number }) {
  const kit = createStepKit();
  const { sketch } = kit;
  const step = singleStep(kit, only);
  const largest = challengeSizes[0];
  /** Reelt antall i Ledelse: alle studier og kurs som bør ligge i Ledelse og strategi, som hoved eller ekstra, i én lang liste uten underkategorier. */
  const leadershipRows = summaryRows.filter((row) => row[6].split("; ").some((entry) => entry.startsWith("Ledelse og strategi › ")));
  const leadershipTitles = [...new Set(leadershipRows.map((row) => row[2].replace(/\u00ad|\(-\)/g, "")))].sort((x, y) => x.localeCompare(y, "nb"));
  const leadershipTotal = leadershipRows.length;
  const leadershipShown = leadershipTitles.slice(0, 10);
  /** Andel av studiene og kursene som mangler fagområde, eller som burde hatt flere enn de har i dag (flere nye fagområder enn tidligere). */
  const totalRows = summaryRows.length;
  const noAreaRows = summaryRows.filter((row) => row[4] === "–").length;
  const moreRows = summaryRows.filter((row) => row[4] !== "–" && 1 + (row[5] === "–" ? 0 : row[5].split("; ").length) > row[4].split("; ").length).length;
  const okRows = totalRows - noAreaRows - moreRows;
  const pct = (count: number) => `${Math.round((count / totalRows) * 100)} %`;
  const noAreaColor = "var(--bi-neutral-40)";
  const smallest = challengeSizes[challengeSizes.length - 1];
  const realLargest = challengeRealSizes[0];
  const scaleMax = Math.max(largest, realLargest);
  const rowCount = Math.max(challengeSizes.length, challengeRealSizes.length);
  const legendItem = (color: string, label: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      <span style={{ width: 9, height: 9, borderRadius: 2, background: color }} />
      {label}
    </span>
  );
  return (
    <div style={{ display: "grid" }}>
      {step(
        1,
        "Store og ujevne grupper",
        `Det største fagområdet har ${largest} studier og kurs, mens det minste har ${smallest}. Lange lister er tungt å lete i, og de minste fagområdene gir lite å velge mellom.\n\nStørrelsene er dessuten misvisende. De reelle størrelsene for fagområdene gjør gruppene enda større.`,
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ fontSize: "0.8125rem", lineHeight: 1.3, fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>Fagområder, største først, etter antall studier og kurs</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 14px", fontSize: "0.75rem", color: "var(--bi-color-neutral-text)" }}>
            {legendItem(treeColors.mainArea, "Nå")}
            {legendItem(treeColors.extraArea, "Reell størrelse")}
          </div>
          {Array.from({ length: rowCount }, (_, index) => {
            const current = challengeSizes[index];
            const real = challengeRealSizes[index];
            return (
              <div key={index} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 52px", alignItems: "center", gap: 8 }}>
                <div style={{ position: "relative", height: 14 }}>
                  {real !== undefined && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(real / scaleMax) * 100}%`, borderRadius: 3, background: treeColors.extraArea }} />}
                  {current !== undefined && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(current / scaleMax) * 100}%`, borderRadius: 3, background: treeColors.mainArea, boxShadow: "0 0 0 1px var(--bi-basic-white)" }} />}
                </div>
                <span style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)", whiteSpace: "nowrap" }}>
                  {current}
                  {real !== undefined && <strong style={{ marginLeft: 6, color: treeColors.extraText }}>{real}</strong>}
                </span>
              </div>
            );
          })}
        </div>,
        { first: true },
      )}
      {step(
        2,
        "Mange mangler fagområde",
        `${noAreaRows} av ${totalRows} studier og kurs (${pct(noAreaRows)}) har ikke noe fagområde, og blir derfor ikke funnet når man blar i fagområdene.\n\nI tillegg burde ${moreRows} (${pct(moreRows)}) hatt flere fagområder enn de har i dag. Til sammen er det ${noAreaRows + moreRows} av ${totalRows} (${pct(noAreaRows + moreRows)}) som mangler fagområde eller burde hatt flere.`,
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ fontSize: "0.8125rem", lineHeight: 1.3, fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>Andel av studiene og kursene, av {totalRows}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              role="img"
              aria-label={`Mangler fagområde ${pct(noAreaRows)}, burde hatt flere ${pct(moreRows)}, resten ${pct(okRows)}`}
              style={{
                flex: "none",
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: `conic-gradient(${noAreaColor} 0 ${(noAreaRows / totalRows) * 100}%, ${treeColors.extraArea} ${(noAreaRows / totalRows) * 100}% ${((noAreaRows + moreRows) / totalRows) * 100}%, ${treeColors.mainArea} ${((noAreaRows + moreRows) / totalRows) * 100}% 100%)`,
              }}
            />
            <div style={{ display: "grid", gap: 8, fontSize: "0.875rem", color: "var(--bi-color-neutral-text)" }}>
              {[
                { color: noAreaColor, label: "Mangler fagområde", count: noAreaRows },
                { color: treeColors.extraArea, label: "Burde hatt flere", count: moreRows },
                { color: treeColors.mainArea, label: "Resten", count: okRows },
              ].map(({ color, label, count }) => (
                <div key={label} style={{ display: "grid", gridTemplateColumns: "12px minmax(0, 1fr)", columnGap: 8, alignItems: "center" }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
                  <span>
                    {label}: <strong>{pct(count)}</strong> <span style={{ color: "var(--bi-color-neutral-text-secondary)" }}>({count})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>,
      )}
      {step(
        3,
        "Ingen underkategorier",
        `Uten underkategorier er det vanskelig å se hva som ligger innenfor hvert fagområde. Ledelse har ${leadershipTotal} studier og kurs i én lang, usortert liste. Her vises ${leadershipShown.length} av dem, og ${leadershipTotal - leadershipShown.length} ligger under.`,
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--bi-color-neutral-text)" }}>
            Ledelse <span style={{ fontWeight: 400, color: "var(--bi-color-neutral-text-secondary)" }}>({leadershipTotal})</span>
          </div>
          <div style={{ display: "grid", gap: 4 }}>
            {leadershipShown.map((title) => (
              <Fragment key={title}>{sketch("sub", { text: title })}</Fragment>
            ))}
            {sketch("merged", { text: `… og ${leadershipTotal - leadershipShown.length} til uten inndeling` })}
          </div>
        </div>,
        { last: true },
      )}
    </div>
  );
}

function ChallengesContentSlide({ only }: { only: number }) {
  const kit = createStepKit();
  const { sketch } = kit;
  const step = singleStep(kit, only);
  return (
    <div style={{ display: "grid" }}>
      {step(
        4,
        "Fagområder som ikke er fag",
        "Offentlig sektor, Prosjektledelse og Internasjonal Business beskriver en målgruppe eller en egenskap, ikke et fag. De samler ulike temaer og gjør at lignende studier og kurs havner forskjellige steder.",
        <div style={{ display: "grid", gap: 8 }}>
          {sketch("merged", { tag: "Målgruppe, ikke fag", text: "Offentlig sektor" })}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 6 }}>
            {["Helse", "Juss", "Skatt", "Sikkerhet"].map((title) => <Fragment key={title}>{sketch("sub", { text: title })}</Fragment>)}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>Ulike temaer med lite til felles</div>
        </div>,
        { first: true },
      )}
      {step(
        5,
        "Navn som er uklare eller gjemmer innhold",
        "Navn som «Finans, økonomi og styring» kan misforstås, og viktige temaer som regnskap, skatt, logistikk og KI er enten gjemt inne i andre fagområder eller mangler i navnet.",
        <div style={{ display: "grid", gap: 8 }}>
          {sketch("new", { tag: "Uklart navn", text: "Finans, økonomi og styring" })}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 6 }}>
            {["Regnskap", "Skatt", "Logistikk", "KI"].map((title) => <Fragment key={title}>{sketch("old", { text: title })}</Fragment>)}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>Temaer som ikke er synlige i navnet</div>
        </div>,
      )}
      {step(
        6,
        "Fagområder som overlapper",
        "Ledelse og Strategi, innovasjon og bærekraft overlapper på strategi, og det er vanskelig å skille dem fra hverandre.",
        <div style={{ position: "relative", height: 84 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "50%", height: 84, boxSizing: "border-box", padding: "8px 10px", background: "var(--bi-primary-5)", border: "1.5px solid var(--bi-primary-20)", borderRadius: "6px 0 0 6px", fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>Ledelse</div>
          <div style={{ position: "absolute", right: 0, top: 0, width: "50%", height: 84, boxSizing: "border-box", padding: "8px 10px", background: "var(--bi-success-5)", border: "1.5px solid var(--bi-success-20)", borderRadius: "0 6px 6px 0", fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)", textAlign: "right" }}>Strategi, innovasjon og bærekraft</div>
          <div style={{ position: "absolute", left: "38%", top: 24, width: "24%", height: 48, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bi-warning-5)", border: "1.5px solid var(--bi-warning-40)", borderRadius: 6, fontSize: "0.75rem", fontWeight: 700, color: "var(--bi-warning-80)" }}>Strategi</div>
        </div>,
        { last: true },
      )}
    </div>
  );
}

function ChallengesPlacementSlide({ only }: { only: number }) {
  const kit = createStepKit();
  const { sketch, stack, studyBox } = kit;
  const step = singleStep(kit, only);
  return (
    <div style={{ display: "grid" }}>
      {step(
        7,
        "Ingen hovedplassering",
        `${beforeAfter.withSeveral} studier og kurs har flere fagområder uten at det er tydelig hvilket som er hovedfagområdet. Det gjør det uklart hvor de hører hjemme, og gir inkonsekvent kategorisering.\n\nMasterkurset «Markedsstrategi - innsikt, posisjonering og vekst» lå for eksempel i Markedsføring, kommunikasjon og kultur, Strategi, innovasjon og bærekraft og Digitalisering og Analytics. Det handler mest om markedsføring, men det sto ikke hvilket av fagområdene som var hovedfagområdet.`,
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 290 }}>
            {studyBox(
              "Markedsstrategi - innsikt, posisjonering og vekst",
              <>
                {sketch("old", { text: "Strategi, innovasjon og bærekraft" })}
                {sketch("old", { text: "Digitalisering og Analytics" })}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>{sketch("main", { text: "Markedsføring, kommunikasjon og kultur" })}</div>
                  <span style={{ flex: "none", padding: "2px 8px", borderRadius: 4, background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", color: "var(--bi-color-primary-text-accent)", fontSize: "0.75rem", fontWeight: 700 }}>Hoved?</span>
                </div>
              </>,
            )}
          </div>
          <div style={{ display: "grid", justifyItems: "center", gap: 8, flex: 1 }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: "50%", background: "var(--bi-warning-5)", border: "1.5px solid var(--bi-warning-40)", color: "var(--bi-warning-80)", fontSize: "1.375rem", fontWeight: 700 }}>?</span>
            <span style={{ fontSize: "0.75rem", textAlign: "center", color: "var(--bi-color-neutral-text-secondary)" }}>Hvilket er hovedfagområdet? Mest markedsføring, men det sto ikke.</span>
          </div>
        </div>,
        { first: true },
      )}
      {step(
        9,
        "Manuelle fagområder og kategorier",
        "I tillegg til fagområdene i den strukturerte dataen finnes det manuelt opprettede fagområder og kategorier andre steder på nettsiden, og disse lages også internt. De er ikke koblet til de strukturerte fagområdene som brukes i globalt søk. Brukeren møter derfor ulike fagområder avhengig av hvor på nettsiden de er, og må forholde seg til flere inndelinger i stedet for én.",
        <div style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            {stack(
              "Globalt søk",
              <>
                {sketch("new", { text: "Fagområde 1" })}
                {sketch("new", { text: "Fagområde 2" })}
                {sketch("new", { text: "Fagområde 3" })}
              </>,
              190,
            )}
            {stack(
              "Manuelle sider",
              <>
                {sketch("merged", { tag: "Egen liste", text: "Kategori A" })}
                {sketch("merged", { text: "Kategori B" })}
                {sketch("merged", { text: "Kategori C" })}
                {sketch("merged", { text: "Kategori D" })}
              </>,
              190,
            )}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>Ikke koblet sammen: ulike fagområder avhengig av hvor man er</div>
        </div>,
      )}
      {step(
        10,
        "Lite synlig i søk",
        "Uten egne temasider for fagområder og underkategorier blir det vanskeligere å bli funnet på de begrepene folk søker etter.",
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ boxSizing: "border-box", padding: "7px 12px", background: "var(--bi-basic-white)", border: "1.5px solid var(--bi-neutral-40)", borderRadius: 6, fontSize: "0.8125rem", color: "var(--bi-color-neutral-text)" }}>Søk: skatt</div>
          {sketch("missing", { text: "Ingen egen temaside for skatt" })}
        </div>,
        { last: true },
      )}
      {step(
        8,
        "Interne regler",
        "Det finnes ingen felles regel for når et studie eller kurs kan ligge i flere fagområder. Noen ledelsesfag legges ikke i Ledelse fordi de allerede ligger i et annet fagområde, mens andre ligger i Ledelse selv om de også ligger i et annet. Hvert fagområde har egne interne regler for hva som kan stå flere steder, og det gir en inkonsekvent helhet der lignende innhold behandles ulikt.",
        <div style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            {stack(
              "",
              studyBox(
                "Helseledelse",
                <>
                  {sketch("old", { text: "Offentlig sektor" })}
                  {sketch("missing", { text: "Ikke i Ledelse" })}
                </>,
              ),
              190,
            )}
            {stack(
              "",
              studyBox(
                "Sikkerhetsledelse",
                <>
                  {sketch("old", { text: "Offentlig sektor" })}
                  {sketch("old", { text: "Ledelse" })}
                </>,
              ),
              190,
            )}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>Samme type fag, ulik regel for hvor det legges</div>
        </div>,
        { last: true },
      )}
    </div>
  );
}

/** Uten hovedplassering står samme studie eller kurs likt i hver av listene for fagområdene det lå i. Eksempelet er det samme som på forrige slide, men viser bare kursene som gjentar seg på tvers av fagområdene. */
function RepeatedListsSlide() {
  const { step } = createStepKit();
  const exampleTitle = "Responsible AI Leadership";
  const exampleRow = summaryRows.find((row) => row[2] === exampleTitle);
  if (!exampleRow) return null;
  const clean = (title: string) => title.replace(/\u00ad|\(-\)/g, "");
  const oldAreas = exampleRow[4].split("; ");
  /** Kursene på samme nivå som ligger i minst to av disse fagområdene. */
  const repeated = summaryRows.filter((row) => row[3] === exampleRow[3] && row[4].split("; ").filter((area) => oldAreas.includes(area)).length >= 2);
  const lists = oldAreas.map((area) => ({
    area,
    titles: [...new Set(repeated.filter((row) => row[4].split("; ").includes(area)).map((row) => clean(row[2])))].sort((x, y) => x.localeCompare(y, "nb")),
  }));
  const timesIn = (title: string) => lists.filter((list) => list.titles.includes(title)).length;
  /** Hvert gjentatte kurs får sin egen farge, så gjentakelsene kan følges på tvers av listene. */
  const repeatColors = [
    { background: "var(--bi-primary-5)", border: "var(--bi-primary-40)", color: "var(--bi-color-primary-text-accent)" },
    { background: "var(--bi-success-5)", border: "var(--bi-success-40)", color: "var(--bi-success-80)" },
    { background: "var(--bi-warning-5)", border: "var(--bi-warning-40)", color: "var(--bi-warning-80)" },
  ];
  const repeatedTitles = [...new Set(lists.flatMap((list) => list.titles))].sort((x, y) => timesIn(y) - timesIn(x) || x.localeCompare(y, "nb"));
  const colorOf = (title: string) => repeatColors[repeatedTitles.indexOf(title) % repeatColors.length];
  return (
    <div style={{ display: "grid" }}>
      {step(
        1,
        "",
        `Uten hovedplassering står samme kurs likt i hver av listene for fagområdene det lå i. «${exampleTitle}» lå i ${oldAreas.length} fagområder og vises derfor ${oldAreas.length} ganger, uten at det står hvilken liste det først og fremst hører hjemme i. Den som blar i fagområdene møter det samme kurset igjen og igjen.`,
        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ fontSize: "0.8125rem", lineHeight: 1.3, fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>Kurs på masternivå</div>
          {lists.map(({ area, titles }) => (
            <div key={area} style={{ display: "grid", gap: 6 }}>
              <div style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--bi-color-neutral-text)" }}>{shortOldName(area)}</div>
              <ul style={{ margin: 0, padding: "0 0 0 26px", listStyle: "none", display: "grid", gap: 4, fontSize: "0.875rem" }}>
                {titles.map((title) => {
                  const tone = colorOf(title);
                  return (
                    <li key={title} style={{ padding: "2px 8px", borderRadius: 4, background: tone.background, border: `1.5px solid ${tone.border}`, fontWeight: title === exampleTitle ? 700 : 400, color: tone.color }}>
                      {title}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>,
        { first: true, last: true },
      )}
    </div>
  );
}

/** Skisse av en side på bi.no: bildet vises uendret og så stort som mulig, med forklaringen som en boble over bildet. Boblen kan skjules, og skissen kan vises i fullskjerm. */
function SketchSlide({ src, width, height, alt, text }: { src: string; width: number; height: number; alt: string; text: string }) {
  const inPresentation = useContext(PresentationContext);
  const [fullscreen, setFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  };
  const frameShadow = "0 1px 6px rgba(0, 25, 50, 0.25)";
  if (inPresentation) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 48, height: pptPageHeight - 4 }}>
        <p style={{ flex: "1 1 0", margin: 0, fontSize: "1.125rem", color: "var(--bi-color-neutral-text-secondary)" }}>{text}</p>
        <img src={src} alt={alt} style={{ flex: "none", height: "100%", width: "auto", borderRadius: 8, boxShadow: frameShadow }} />
      </div>
    );
  }
  return (
    <div ref={rootRef} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12, ...(fullscreen ? { height: "100%", boxSizing: "border-box", padding: 16, background: "#EBF3FF" } : {}) }}>
      {/* Utenfor fullskjerm ligger knappen på linje med sliden sin tittel rett over skissen: tittelraden er 32 px høy med 16 px luft under. */}
      <div style={fullscreen ? { display: "flex", justifyContent: "flex-end", flex: "none" } : { position: "absolute", right: 0, top: -48, height: 32, display: "flex", alignItems: "center" }}>
        <Button size="medium" variant="text" onClick={toggleFullscreen}>
          {fullscreen ? "Avslutt fullskjerm" : "Fullskjerm"}
        </Button>
      </div>
      <div style={fullscreen ? { flex: "1 1 0", minHeight: 0, display: "flex", justifyContent: "center" } : undefined}>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: 8, boxShadow: frameShadow, ...(fullscreen ? { height: "100%", aspectRatio: `${width} / ${height}`, maxWidth: "100%" } : { width: "100%" }) }}>
          <img src={src} alt={alt} style={{ display: "block", width: "100%", height: fullscreen ? "100%" : "auto" }} />
          <p style={{ position: "absolute", right: "3%", bottom: "3%", width: "42%", margin: 0, padding: "14px 18px", boxSizing: "border-box", background: "#ffffff", border: "1px solid var(--bi-primary-20)", borderRadius: 14, boxShadow: "0 4px 16px rgba(0, 25, 50, 0.18)", fontSize: "0.9375rem", color: "var(--bi-color-neutral-text)" }}>{text}</p>
        </div>
      </div>
    </div>
  );
}

/** Illustrasjonsboksen i et trinn. I PPT-visningen skaleres hele boksen opp, med tekst og skisser, til den fyller bredden og høyden som er ledig. */
export function StepVisual({ children }: { children: React.ReactNode }) {
  const inPresentation = useContext(PresentationContext);
  const stageScale = useContext(StageScaleContext);
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0, natural: 402, above: 0 });
  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    /** Hvor langt ned på lysbildet illustrasjonen starter, så den sammen med innledningen over får plass på én side. */
    const offsetAbove = () => {
      const root = outer.closest<HTMLElement>("[data-ppt-root]");
      if (!root) return 0;
      const box = root.getBoundingClientRect();
      return (outer.getBoundingClientRect().top - box.top) / (box.height / (root.offsetHeight || 1) || 1);
    };
    const measure = () =>
      setSize((previous) => ({
        width: outer.clientWidth,
        height: inner.offsetHeight,
        natural: Math.max(previous.natural, inner.scrollWidth > inner.clientWidth ? inner.scrollWidth + 16 : 0),
        above: offsetAbove(),
      }));
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    measure();
    return () => observer.disconnect();
  }, [inPresentation]);
  const boxStyle = { display: "grid", gap: 8, padding: 16, boxSizing: "border-box", background: "var(--bi-color-primary-background)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: "var(--bi-radius-large)" } as const;
  if (!inPresentation) return <div style={{ flex: "0 0 402px", maxWidth: "100%", ...boxStyle }}>{children}</div>;
  const scale = size.width && size.height ? Math.max(1, Math.min(size.width / size.natural, (pptPageHeight - 24 - (size.above < pptPageHeight / 2 ? size.above : 0)) / size.height)) : 1;
  return (
    <div ref={outerRef} style={{ flex: "1 1 0", minWidth: 402, height: size.height * scale }}>
      <StageScaleContext.Provider value={stageScale * scale}>
        <div ref={innerRef} style={{ width: size.natural, transform: `scale(${scale})`, transformOrigin: "top left", ...boxStyle }}>
          {children}
        </div>
      </StageScaleContext.Provider>
    </div>
  );
}

/** Byggeklosser til trinnvisning med skisser uten navn: vertikal trinnlinje med tekst til venstre og illustrasjon til høyre. */
function createStepKit() {
  type Variant = "old" | "missing" | "merged" | "removed" | "new" | "main" | "extraBefore" | "extraNow" | "sub";
  const labelStyles = {
    main: { background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", color: "var(--bi-color-primary-text-accent)" },
    neutral: { background: "var(--bi-basic-white)", border: "1px solid var(--bi-neutral-40)", color: "var(--bi-color-neutral-text-secondary)" },
  };
  const tagStyles = {
    removed: { background: "var(--bi-alert-5)", border: "1px solid var(--bi-alert-20)", color: "var(--bi-alert-80)" },
    extraNow: { background: "var(--bi-success-5)", border: "1px solid var(--bi-success-20)", color: "var(--bi-success-80)" },
    merged: { background: "var(--bi-warning-5)", border: "1px solid var(--bi-warning-40)", color: "var(--bi-warning-80)" },
  };
  /** En skisse av en boks. Med etikett ligger etiketten halvveis over øvre kant. */
  const sketch = (variant: Variant, options: { width?: number | string; label?: string; tag?: string; text?: string } = {}) => {
    const { width = "100%", label, tag, text } = options;
    const hasLabel = Boolean(label || tag);
    const styles = {
      old: { background: "var(--bi-basic-white)", border: "1.5px dashed var(--bi-neutral-40)" },
      missing: { background: "var(--bi-alert-5)", border: "1.5px dashed var(--bi-alert-60)" },
      merged: { background: "var(--bi-warning-5)", border: "1.5px solid var(--bi-warning-40)" },
      removed: { background: "var(--bi-alert-5)", border: "1.5px solid var(--bi-alert-20)" },
      new: { background: "var(--bi-primary-5)", border: "1.5px solid var(--bi-primary-20)" },
      main: { background: "#0b4db4", border: "1.5px solid #0b4db4" },
      extraBefore: { background: "var(--bi-basic-white)", border: "1.5px solid var(--bi-primary-40)" },
      extraNow: { background: "var(--bi-success-5)", border: "1.5px solid var(--bi-success-20)" },
      sub: { background: "var(--bi-basic-white)", border: "1.5px solid var(--bi-primary-20)" },
    }[variant];
    return (
      <div style={{ position: "relative", width, marginTop: hasLabel ? 8 : 0 }}>
        {label && (
          <span style={{ position: "absolute", top: -8, left: 8, zIndex: 1, padding: "1px 6px", borderRadius: 4, ...(variant === "main" ? labelStyles.main : labelStyles.neutral), fontWeight: 700, fontSize: "0.6875rem", lineHeight: 1.3 }}>{label}</span>
        )}
        {tag && (variant === "removed" || variant === "extraNow" || variant === "merged") && (
          <span style={{ position: "absolute", top: -8, ...(label ? { right: 8 } : { left: 8 }), zIndex: 1, padding: "1px 6px", borderRadius: 4, ...tagStyles[variant], fontWeight: 700, fontSize: "0.6875rem", lineHeight: 1.3 }}>{tag}</span>
        )}
        <div style={{ position: "relative", boxSizing: "border-box", width: "100%", height: hasLabel && text ? 34 : 26, borderRadius: 5, ...styles }}>
          {variant === "removed" && <span style={{ position: "absolute", left: 6, right: 6, top: hasLabel ? "calc(50% + 4px)" : "50%", height: 2, background: "var(--bi-alert-60)" }} />}
          {text && (
            <span style={{ position: "absolute", left: 8, right: 6, top: hasLabel ? "calc(50% + 4px)" : "50%", transform: "translateY(-50%)", fontSize: "0.75rem", lineHeight: 1.35, color: variant === "removed" || variant === "missing" ? "var(--bi-alert-80)" : variant === "main" ? "var(--bi-basic-white)" : variant === "new" ? "var(--bi-color-primary-text-accent)" : variant === "merged" ? "var(--bi-warning-80)" : "var(--bi-color-neutral-text-secondary)", whiteSpace: "nowrap", overflow: "hidden" }}>{text}</span>
          )}
        </div>
      </div>
    );
  };
  const caption = (text: string, twoLines = false) => <div style={{ minHeight: twoLines ? 36 : undefined, fontSize: "0.8125rem", lineHeight: 1.3, fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>{text}</div>;
  const stack = (title: string, children: React.ReactNode, width = 150, twoLines = false) => (
    <div style={{ display: "grid", gap: 6, width, alignContent: "start" }}>
      {title && caption(title, twoLines)}
      {children}
    </div>
  );
  const arrow = (twoLines = false, extra = 0) => (
    <div style={{ paddingTop: (twoLines ? 46 : 30) + extra }}>
      <ChangeArrow />
    </div>
  );
  /** Ramme rundt alle fagområdene til ett studie. */
  const studyBox = (title: string, children: React.ReactNode) => (
    <div style={{ display: "grid", gap: 6, padding: 10, boxSizing: "border-box", background: "var(--bi-basic-white)", border: "1.5px solid var(--bi-neutral-40)", borderRadius: 8 }}>
      <div style={{ fontSize: "0.75rem", fontWeight: 700, lineHeight: 1.3, color: "var(--bi-color-neutral-text-secondary)" }}>{title}</div>
      {children}
    </div>
  );
  const subBoxes = (count: number) => (
    <div style={{ position: "relative", display: "grid", gap: 10, paddingLeft: 26 }}>
      <span style={{ position: "absolute", left: 9, top: -6, bottom: 13, width: 1, background: "#9fb0c2" }} />
      {Array.from({ length: count }, (_, index) => (
        <div key={index} style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: -17, top: 13, width: 17, height: 1, background: "#9fb0c2" }} />
          {sketch("sub", { text: `Underkategori ${index + 1}` })}
        </div>
      ))}
    </div>
  );
  const step = (number: number, title: string, text: string, visual: React.ReactNode, options: { first?: boolean; last?: boolean } = {}) => (
    <div style={{ display: "grid", gridTemplateColumns: title ? "40px minmax(0, 1fr)" : "minmax(0, 1fr)", columnGap: 16, alignItems: "stretch" }}>
      {title && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ position: "absolute", left: "calc(50% - 1px)", width: 2, top: options.first ? "50%" : 0, bottom: options.last ? "50%" : 0, background: "var(--bi-primary-20)" }} />
          <span
            aria-hidden="true"
            style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: "50%", background: "var(--bi-primary-10)", color: "#0b4db4", fontWeight: 700 }}
          >
            {number}
          </span>
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", padding: "16px 0", minWidth: 0 }}>
        <div style={{ flex: "1 1 340px", maxWidth: 520, display: "grid", gap: 8 }}>
          {title && <div style={{ fontWeight: 700, fontSize: "1.0625rem" }}>{title}</div>}
          <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem", whiteSpace: "pre-line" }}>{text}</p>
        </div>
        <StepVisual>{visual}</StepVisual>
      </div>
    </div>
  );
  return { sketch, stack, arrow, studyBox, subBoxes, step };
}

/** Første kort i «Hva bør gjøres?»: de fem stegene som er gjort for å stramme opp strukturen, med skisser uten navn. */
function StepsSlide({ only }: { only: number }) {
  const kit = createStepKit();
  const { sketch, stack, arrow, studyBox, subBoxes } = kit;
  const step = singleStep(kit, only);
  return (
    <div style={{ display: "grid" }}>
      {step(
        1,
        "Færre og tydeligere fagområder",
        "Fagområdene bør få nye navn, og enkelte bør byttes ut eller slås sammen. Det gir en tydeligere og mer konsekvent struktur. Offentlig sektor, Prosjektledelse og Internasjonal Business bør ikke lenger være egne fagområder, og studiene og kursene bør fordeles på fagområder som passer bedre.",
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          {stack(
            "Fagområder nå",
            <>
              {sketch("old", { text: "Fagområde 1" })}
              {sketch("merged", { tag: "Utydelig", text: "Fagområde 2 og 3" })}
              {sketch("removed", { tag: "Fjernet", text: "Fagområde 3" })}
            </>,
          )}
          {arrow()}
          {stack(
            "Nytt forslag",
            <>
              {sketch("new", { text: "Fagområde 1" })}
              {sketch("new", { text: "Fagområde 2" })}
            </>,
          )}
        </div>,
        { first: true },
      )}
      {step(
        2,
        "Ett hovedfagområde for alle",
        "Alle studier og kurs bør få ett valgt hovedfagområde. Det er spesielt viktig for de som hadde flere fagområder, siden det gir et hierarki mellom hovedfagområdet og de ekstra. Studier og kurs som manglet fagområde, bør også få et hovedfagområde.",
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          {stack(
            "",
            studyBox(
              "Studie 1 nå",
              <>
                {sketch("old", { text: "Fagområde 1" })}
                {sketch("old", { text: "Fagområde 2" })}
              </>,
            ),
          )}
          {arrow(false, 8)}
          {stack(
            "",
            studyBox(
              "Studie 1 nytt forslag",
              <>
                {sketch("main", { label: "Hoved", text: "Fagområde 1" })}
                {sketch("extraBefore", { text: "Fagområde 2" })}
              </>,
            ),
          )}
        </div>,
      )}
      {step(
        3,
        "Fagområder lagt til, fjernet eller flyttet",
        "Studier og kurs kan ha ekstra fagområder i tillegg til hovedfagområdet. Noen hadde ekstra fra før, og andre bør få det nå. Fagområder bør legges til der de passer, fjernes der de ikke lenger passer, og flyttes fra et annet sted når de hører bedre hjemme i et annet fagområde. Studier og kurs som manglet fagområde, bør få fagområder lagt til.",
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          {stack(
            "",
            studyBox(
              "Studie 1 nå",
              <>
                {sketch("old", { text: "Fagområde 1" })}
                {sketch("removed", { tag: "Fjernet", text: "Fagområde 3" })}
              </>,
            ),
          )}
          {arrow(false, 8)}
          {stack(
            "",
            studyBox(
              "Studie 1 nytt forslag",
              <>
                {sketch("main", { label: "Hoved", text: "Fagområde 1" })}
                {sketch("extraNow", { tag: "Nytt", text: "Fagområde 4" })}
              </>,
            ),
          )}
        </div>,
      )}
      {step(
        4,
        "Underkategorier i alle fagområder",
        "Hvert fagområde bør deles inn i underkategorier som gir en finere inndeling av fagfeltet. Underkategorier bør lages for alle fagområdene, slik at det blir lettere å se hva som ligger innenfor hvert av dem.",
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16, width: "100%" }}>
          <div style={{ display: "grid", gap: 8, flex: 1, alignContent: "start" }}>
            {sketch("new", { text: "Fagområde 1" })}
            {subBoxes(3)}
          </div>
          <div style={{ display: "grid", gap: 8, flex: 1, alignContent: "start" }}>
            {sketch("new", { text: "Fagområde 2" })}
            {subBoxes(2)}
          </div>
        </div>,
      )}
      {step(
        5,
        "Én underkategori per fagområde",
        "Alle studier og kurs bør plasseres i et fagområde og få en underkategori i det fagområdet. Det gjelder både hovedfagområdet og hvert ekstra fagområde de plasseres i.",
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          {stack(
            "",
            studyBox(
              "Studie 1 nå",
              <>
                {sketch("old", { text: "Fagområde 1" })}
                {sketch("old", { text: "Fagområde 2" })}
              </>,
            ),
          )}
          {arrow(false, 8)}
          {stack(
            "",
            studyBox(
              "Studie 1 nytt forslag",
              <>
                {sketch("main", { label: "Hoved", text: "Fagområde 1" })}
                {subBoxes(1)}
                <div style={{ height: 4 }} />
                {sketch("extraBefore", { text: "Fagområde 2" })}
                {subBoxes(1)}
              </>,
            ),
          )}
        </div>,
        { last: true },
      )}
    </div>
  );
}

function KeepAreaSlide() {
  const total = summaryRows.length;
  const count = (test: (statuses: Status[]) => boolean) => summaryRows.filter((row) => test(row[1])).length;
  const prioritisedCount = count((statuses) => statuses.includes("1 fagområde prioritert"));
  const keptCount = count((statuses) => !statuses.includes("1 fagområde prioritert") && (statuses.includes("Uendret") || statuses.includes("Endret navn på fagområde")));
  const movedCount = count((statuses) => statuses.includes("Flyttet til nytt fagområde"));
  const missingCount = count((statuses) => statuses.includes("Manglet fagområde"));
  const extraCount = count((statuses) => statuses.includes("Lagt til ekstra fagområde"));
  const percent = (value: number) => Math.round((value / total) * 100);
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
      <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`Bare ${percent(movedCount)} % bør få et annet hovedfagområde enn før. ${percent(keptCount + prioritisedCount)} % bør beholde ett av fagområdene sine som hovedfagområde, og ${percent(missingCount)} % bør få et fagområde for første gang. I tillegg bør ${extraCount} av dem som hadde fagområder fra før få ett eller flere ekstra.`}</p>
      {barWithLegend([
        { key: "kept", value: keptCount, color: statusPieStrong.Uendret, label: "Beholdt fagområdet (uendret eller nytt navn)", legend: "beholdt" },
        { key: "prio", value: prioritisedCount, color: statusPieStrong["1 fagområde prioritert"], label: "Valgt hovedfagområde", legend: "valgt hovedfagområde" },
        { key: "moved", value: movedCount, color: statusPieStrong["Flyttet til nytt fagområde"], label: "Flyttet til nytt fagområde", legend: "flyttet" },
        { key: "missing", value: missingCount, color: statusPieStrong["Manglet fagområde"], label: "Manglet fagområde", legend: "manglet" },
      ])}
    </div>
  );
}

const subcategoryReasons: Record<string, string> = {
  "Finans, økonomi og regnskap › Bedriftsøkonomi og økonomistyring": "Bedriftsøkonomi og økonomistyring er store og vanlige begreper. Her ligger brede økonomi- og administrasjonsstudier som gir en grunnleggende forståelse av hvordan virksomheter drives økonomisk, og kurs i budsjettering, prestasjonsstyring og beslutningsstøtte som ledere søker etter.",
  "Finans, økonomi og regnskap › Bærekraftig finans": "Bør skilles ut fra Finans og investering fordi bærekraft og finans er et eget, voksende tema med egne kurs, og et begrep mange søker på.",
  "Finans, økonomi og regnskap › Finans og investering": "Kjernen i finansfaget: verdsettelse, investering og finansiell analyse. Finans og investering er store og vanlige begreper.",
  "Finans, økonomi og regnskap › Fintech": "Fintech er et vanlig begrep mellom finans og teknologi. Studiene og kursene bør ha KI, digitalisering og analytics som hovedfagområde, men skal også være lette å finne under Finans.",
  "Innovasjon, bærekraft og logistikk › Logistikk og forsyningskjeder": "Logistikk og supply chain er vanlige begreper, og var tidligere gjemt inne i Finans. Handler om hvordan varer og tjenester flyttes og styres gjennom verdikjeden, fra innkjøp og lager til transport og drift. Bærekraftige forsyningskjeder og innovasjon i verdikjeden hører naturlig sammen med resten av fagområdet.",
  "Finans, økonomi og regnskap › Regnskap og revisjon": "Regnskap er et stort og vanlig søkeord og et eget yrkesløp med revisor og regnskapsfører, og skal være synlig i både navn og underkategori.",
  "Finans, økonomi og regnskap › Samfunnsøkonomi og matematikk": "Samfunnsøkonomi er et eget og kjent fagbegrep. Teoretisk og analytisk økonomi, som mikroøkonomi og matematikk for økonomer, skiller seg fra de bedriftsrettede temaene.",
  "HR og organisasjonsutvikling › Arbeidsmiljø": "Arbeidsmiljø er et vanlig begrep. Handler om hvordan folk har det på jobb: motivasjon, arbeidsglede, HMS og helsefremmende ledelse. Gjelder den enkelte medarbeideren og trivsel, ikke organisasjonen som helhet.",
  "HR og organisasjonsutvikling › Endringsledelse": "Endringsledelse er et stort og vanlig søkeord. Egen inngang for endringsarbeid og omstilling, et tema mange leter etter.",
  "HR og organisasjonsutvikling › HR og personalledelse": "HR er et stort og vanlig begrep, og kjernen i fagområdet: rekruttering, onboarding og oppfølging av ansatte.",
  "HR og organisasjonsutvikling › Organisasjonspsykologi": "Hvordan grupper og organisasjoner fungerer: atferd, samspill, team og kultur. Handler om organisasjonen som helhet, ikke om den enkelte medarbeiderens trivsel.",
  "Helse, skole og barnehage › Helse": "Helse er et stort og vanlig begrep. Ledelse i helse- og omsorgstjenesten er en egen bransje med egne behov og målgruppe.",
  "Helse, skole og barnehage › Skole og barnehage": "Skole og barnehage er vanlige begreper. Rektor- og styrerutdanning og pedagogisk ledelse har en annen målgruppe enn helse.",
  "Juss, skatt og eiendom › Arbeidsrett": "Arbeidsrett er et eget og kjent rettsområde som er viktig for både HR og ledere.",
  "Juss, skatt og eiendom › Compliance": "Compliance er et vanlig begrep. Regelverk, personvern og risikostyring er et tema som trenger en egen oversikt.",
  "Juss, skatt og eiendom › Eiendomsmegling": "Eiendomsmegling er en egen yrkesutdanning for eiendomsmeglere, og et begrep de fleste kjenner igjen.",
  "Juss, skatt og eiendom › Forretningsjus og rettsvitenskap": "Juss er et stort og vanlig begrep. Generell juss for næringslivet, fra rettsvitenskap til foretaksrett.",
  "Juss, skatt og eiendom › Skatt og avgift": "Skatt og avgift er store og vanlige søkeord. Temaet var gjemt rundt på flere fagområder, og bør samles og gjøres synlig.",
  "KI, digitalisering og analytics › KI-etikk, regulering og personvern": "Etikk, regulering og personvern i bruk av KI er et eget tema med vanlige søkeord som personvern og regulering, og skiller seg fra de tekniske kursene.",
  "KI, digitalisering og analytics › Data science og analytics": "Data science og analytics er vanlige begreper. Dataanalyse og maskinlæring i forretning, med egne metoder og verktøy.",
  "KI, digitalisering og analytics › Digital transformasjon": "Digital transformasjon er et vanlig begrep. Handler om hvordan virksomheter omstiller seg digitalt, med mer vekt på organisasjon og strategi enn teknikk.",
  "KI, digitalisering og analytics › KI": "KI er et stort og vanlig begrep, og hovedtema for flest studier og kurs i fagområdet. Fortjener en egen inngang.",
  "KI, digitalisering og analytics › Statistikk og metode": "Statistikk og metode er grunnleggende fag som brukes på tvers av fagområdene.",
  "Ledelse og strategi › Generell ledelse og lederutvikling": "Ledelse og lederutvikling er de største og mest vanlige begrepene. Brede lederutdanninger og personlig lederutvikling som coaching, påvirkning og kommunikasjon, og inngangen for de fleste ledere.",
  "Ledelse og strategi › Helse-, skole- og barnehageledelse": "Tverrgående tema: ledelse i helse og skole bør ha Helse, skole og barnehage som hovedfagområde, men skal også kunne finnes under Ledelse og strategi.",
  "Ledelse og strategi › HR-ledelse og endringsledelse": "Tverrgående tema: å lede team og medarbeidere gjennom prestasjon, arbeidsmiljø og endring bør ha HR og organisasjonsutvikling som hovedfagområde, men er også ledelse.",
  "Ledelse og strategi › Prosjektledelse": "Prosjektledelse er et vanlig begrep. Var tidligere et eget fagområde, men var for lite og overlapper mye med ledelse, så det hører hjemme i Ledelse og strategi.",
  "Ledelse og strategi › Sikkerhets- og beredskapsledelse": "Tverrgående tema: sikkerhetsledelse bør ha Sikkerhet og beredskap som hovedfagområde, men er også ledelse.",
  "Ledelse og strategi › Strategisk ledelse": "Strategi er et vanlig søkeord, men har mye overlapp med ledelse, noe som gjør det vanskelig å skille dem. Strategi og ledelse på toppnivå, som styrearbeid, strategiarbeid og prestasjonsstyring. Få har det som hovedtema, men mange berører det.",
  "Markedsføring, kommunikasjon og kultur › Kommunikasjon": "Kommunikasjon er et stort og vanlig begrep, og et eget fag, ikke bare en del av markedsføring.",
  "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business": "Internasjonal profil er en egenskap ved studiene og kursene, ikke et fagområde. Det som handler om kultur og internasjonal forståelse bør samles her.",
  "Markedsføring, kommunikasjon og kultur › Kunde- og markedsinnsikt": "Forbrukerpsykologi, kunderelasjoner og metode for å forstå kunder og marked. Kundeinnsikt er et vanlig begrep.",
  "Markedsføring, kommunikasjon og kultur › Markedsføring": "Markedsføring er et stort og vanlig begrep, og kjernen i fagområdet.",
  "Sikkerhet og beredskap › Beredskap og krisehåndtering": "Beredskap og krisehåndtering er vanlige begreper. Handler om å forberede seg på og håndtere kriser, terror og det uventede.",
  "Sikkerhet og beredskap › Sikkerhetsledelse og cybersikkerhet": "Cybersikkerhet er et stort og vanlig begrep. Sikkerhetsledelse og digital sikkerhet for ledere.",
  "Innovasjon, bærekraft og logistikk › Bærekraft": "Bærekraft er et stort og vanlig begrep som går på tvers av alle fagområder, og mange studier og kurs har det som ekstra fagområde.",
  "Innovasjon, bærekraft og logistikk › Innovasjon og entreprenørskap": "Innovasjon og entreprenørskap er vanlige begreper. Nyskaping, forretningsutvikling og entreprenørskap er et eget tema med egne kurs.",
};

type SplitItem = { name: string; main: number; extra: number; total: number; color: string };

const wrapWords = (text: string, max: number): string[] => {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
};

function AreaSplitSankey({ area, items }: { area: string; items: SplitItem[] }) {
  const width = 300;
  const nodeWidth = 14;
  const gap = 12;
  const lineHeight = 20;
  const nameHeight = 26;
  const labelLines = wrapLabel(area, 20);
  const areaGray = "var(--bi-neutral-50)";
  const iconHeight = 34;
  const lineStep = 22;
  const boxContentHeight = 20 + iconHeight + 12 + labelLines.length * lineStep + 14;
  const total = items.reduce((sum, item) => sum + item.total, 0);
  const gradientPrefix = `split-${area.replace(/\W/g, "")}`;
  // Boksen har samme høyde som firkanten alt går ut fra, så skalaen økes til firkanten er stor nok til ikon og navn
  const scale = Math.max(3, boxContentHeight / total);
  const prepared = items.map((item) => {
    const reasonLines = wrapWords(subcategoryReasons[`${area} › ${item.name}`] ?? "", 80);
    const textHeight = nameHeight + reasonLines.length * lineHeight;
    return { ...item, reasonLines, textHeight, size: Math.max(item.total * scale, textHeight + 6) };
  });
  const rightHeight = prepared.reduce((sum, item) => sum + item.size, 0) + gap * (prepared.length - 1);
  const leftHeight = total * scale;
  const height = Math.max(leftHeight, rightHeight);
  const leftY = (height - leftHeight) / 2;
  let rightCursor = (height - rightHeight) / 2;
  let leftCursor = leftY;
  const nodes = prepared.map((item) => {
    const bandHeight = item.total * scale;
    const node = { ...item, y: rightCursor, y0: leftCursor, y1: rightCursor + (item.size - bandHeight) / 2, bandHeight };
    rightCursor += item.size + gap;
    leftCursor += bandHeight;
    return node;
  });
  return (
    <svg viewBox={`-290 -10 ${290 + width + 700} ${height + 20}`} role="img" aria-label={`${area} delt opp i underkategorier`} style={{ width: "100%", height: "auto" }}>
      {nodes.map((node) => {
        const x0 = nodeWidth;
        const x1 = width - nodeWidth;
        const c = (x1 - x0) / 2;
        const path = `M ${x0} ${node.y0} C ${x0 + c} ${node.y0} ${x1 - c} ${node.y1} ${x1} ${node.y1} L ${x1} ${node.y1 + node.bandHeight} C ${x1 - c} ${node.y1 + node.bandHeight} ${x0 + c} ${node.y0 + node.bandHeight} ${x0} ${node.y0 + node.bandHeight} Z`;
        return (
          <g key={node.name}>
            <defs>
              <linearGradient id={`${gradientPrefix}-${node.name.replace(/\W/g, "")}`} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x1} y2={0}>
                <stop offset="0%" stopColor="#597694" />
                <stop offset="100%" stopColor={node.color} />
              </linearGradient>
            </defs>
            <path d={path} fill={`url(#${gradientPrefix}-${node.name.replace(/\W/g, "")})`} fillOpacity={0.5}>
              <title>{`${node.name}: ${node.total}`}</title>
            </path>
          </g>
        );
      })}
      <rect x={0} y={leftY} width={nodeWidth} height={leftHeight} fill={areaGray} />
      {(() => {
        // Tittelen står tett inntil firkanten i stedet for langt ut til venstre
        const textWidth = Math.max(...labelLines.map((line, index) => (index === labelLines.length - 1 ? `${line} (${total})` : line).length)) * 9.6;
        const lineStart = -(textWidth + 32);
        const centerX = lineStart / 2 - 8;
        const textHeight = iconHeight + 12 + labelLines.length * lineStep;
        const contentTop = leftY + (leftHeight - textHeight) / 2;
        return (
          <g>
            <AreaIconInSvg area={area} centerX={centerX} top={contentTop} height={iconHeight} color={areaGray} />
            <text x={centerX} y={contentTop + iconHeight + 12 + 16} textAnchor="middle" fontSize="17" fontWeight="700" fill="#222d38">
              {labelLines.map((line, lineIndex) => (
                <tspan key={line} x={centerX} dy={lineIndex === 0 ? 0 : lineStep}>
                  {line}
                  {lineIndex === labelLines.length - 1 && ` (${total})`}
                </tspan>
              ))}
            </text>
          </g>
        );
      })()}
      {nodes.map((node) => (
        <g key={node.name}>
          <rect x={width - nodeWidth} y={node.y} width={nodeWidth} height={node.size} fill={node.color} />
          <text x={width + 8} y={node.y + (node.size - node.textHeight) / 2 + 17} fontSize="15" fill="#222d38">
            <tspan fontSize="17" fontWeight="700">
              {node.name} ({node.total})
            </tspan>
            {node.reasonLines.map((line, lineIndex) => (
              <tspan key={line} x={width + 8} dy={lineIndex === 0 ? nameHeight : lineHeight} fill="#475e75">
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AreaSubcategorySlide({ area }: { area: string }) {
  const entry = areaTree.find((candidate) => candidate.area === area);
  if (!entry) return null;
  const items: SplitItem[] = entry.subs
    .map(([name, { main, extra }]) => ({ name, main, extra, total: main + extra }))
    .filter((item) => item.total > 0)
    .sort((x, y) => y.total - x.total || x.name.localeCompare(y.name, "nb"))
    .map((item, index) => ({ ...item, color: blueShades[index % blueShades.length] }));
  return <AreaSplitSankey area={area} items={items} />;
}

const crossCuttingExamples: BeforeAfterExample[] = [
  { title: "Helseledelse", level: "Masterkurs" },
  { title: "Bachelor fintech", level: "Bachelorkurs" },
  { title: "Sikkerhetsledelse", level: "Bachelorkurs" },
];

function CrossCuttingSlide() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <p style={{ margin: 0, maxWidth: 820, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Studier og kurs som går på tvers kan finnes flere steder. Hovedfagområdet bestemmer hvor de bør stå i den grupperte lista, med fagområde og underkategori som overskrifter.
        De ekstra fagområdene gjør at de også kan vises under de andre fagområdene, så de blir funnet uansett hvilken inngang man velger.
      </p>
      <BeforeAfterExamples examples={crossCuttingExamples} showLocations />
      <SubcategoryOverlap />
    </div>
  );
}

/** Blå og grå toner per fagområde i overlappdiagrammet. */
const overlapColors: Record<string, string> = {
  "Finans, økonomi og regnskap": "#042f5b",
  "Ledelse og strategi": "#0b4db4",
  "Innovasjon, bærekraft og logistikk": "#3a7be0",
  "KI, digitalisering og analytics": "#6196f4",
  "Markedsføring, kommunikasjon og kultur": "#9ec0f1",
  "HR og organisasjonsutvikling": "#597694",
  "Helse, skole og barnehage": "#90a3b7",
  "Sikkerhet og beredskap": "#2c3e50",
  "Juss, skatt og eiendom": "#b4c0cd",
};
const overlapColor = (area: string) => overlapColors[area] ?? "#c8d1db";

/** Underkategorier som oftest står sammen på det samme studiet eller kurset. */function SubcategoryOverlap() {
  const [focus, setFocus] = useState<string | null>(null);
  const flowMap = new Map<string, { from: string; to: string; count: number }>();
  summaryRows.forEach((row) => {
    const [main, ...extras] = [...new Set(row[6].split("; "))];
    extras.forEach((extra) => {
      const key = `${main}|${extra}`;
      flowMap.set(key, { from: main, to: extra, count: (flowMap.get(key)?.count ?? 0) + 1 });
    });
  });
  const flows = [...flowMap.values()].sort((x, y) => y.count - x.count || x.from.localeCompare(y.from, "nb")).slice(0, 14);
  const totalOf = (side: "from" | "to") => {
    const totals = new Map<string, number>();
    flows.forEach((flow) => totals.set(flow[side], (totals.get(flow[side]) ?? 0) + flow.count));
    return totals;
  };
  const leftTotals = totalOf("from");
  const rightTotals = totalOf("to");
  const crossings = (leftOrder: string[], rightOrder: string[]) => {
    let count = 0;
    flows.forEach((a, i) =>
      flows.slice(i + 1).forEach((b) => {
        const left = leftOrder.indexOf(a.from) - leftOrder.indexOf(b.from);
        const right = rightOrder.indexOf(a.to) - rightOrder.indexOf(b.to);
        if (left * right < 0) count += a.count * b.count;
      }),
    );
    return count;
  };
  const areaOrder = ["Ledelse og strategi", "Finans, økonomi og regnskap", "Innovasjon, bærekraft og logistikk", ...Object.keys(areaColors)];
  const rightRank = (name: string) => areaOrder.indexOf(name.split(" › ")[0]);
  const barycenter = (names: string[], side: "from" | "to", otherOrder: string[]) => {
    const other = side === "from" ? "to" : "from";
    const position = (name: string) => {
      const related = flows.filter((flow) => flow[side] === name);
      return related.reduce((sum, flow) => sum + otherOrder.indexOf(flow[other]) * flow.count, 0) / (related.reduce((sum, flow) => sum + flow.count, 0) || 1);
    };
    return [...names].sort((x, y) => (side === "to" ? rightRank(x) - rightRank(y) : 0) || position(x) - position(y));
  };
  let left = [...leftTotals.keys()].sort((x, y) => (leftTotals.get(y) ?? 0) - (leftTotals.get(x) ?? 0));
  let right = [...rightTotals.keys()];
  for (let pass = 0; pass < 6; pass++) {
    right = barycenter(right, "to", left);
    left = barycenter(left, "from", right);
  }
  // Bytter nabonoder så lenge det gir færre kryssende bånd. Til høyre holdes fagområdene samlet i fast rekkefølge.
  let improved = true;
  while (improved) {
    improved = false;
    for (const side of ["left", "right"] as const) {
      const order = side === "left" ? left : right;
      for (let i = 0; i < order.length - 1; i++) {
        if (side === "right" && rightRank(order[i]) !== rightRank(order[i + 1])) continue;
        const swapped = [...order];
        [swapped[i], swapped[i + 1]] = [swapped[i + 1], swapped[i]];
        const before = crossings(left, right);
        const after = side === "left" ? crossings(swapped, right) : crossings(left, swapped);
        if (after < before) {
          if (side === "left") left = swapped;
          else right = swapped;
          improved = true;
          break;
        }
      }
    }
  }

  const width = 420;
  const nodeWidth = 14;
  const gap = 12;
  const scale = 7;
  const minNode = 30;
  const sizeOf = (totals: Map<string, number>) => (name: string) => Math.max((totals.get(name) ?? 0) * scale, minNode);
  const leftSize = sizeOf(leftTotals);
  const rightSize = sizeOf(rightTotals);
  const columnHeight = (names: string[], size: (name: string) => number) => names.reduce((sum, name) => sum + size(name), 0) + gap * (names.length - 1);
  const height = Math.max(columnHeight(left, leftSize), columnHeight(right, rightSize));
  const place = (names: string[], size: (name: string) => number) => {
    const offset = (height - columnHeight(names, size)) / 2;
    const positions = new Map<string, number>();
    let cursor = offset;
    names.forEach((name) => {
      positions.set(name, cursor);
      cursor += size(name) + gap;
    });
    return positions;
  };
  const leftY = place(left, leftSize);
  const rightY = place(right, rightSize);
  const leftCursor = new Map(left.map((name) => [name, (leftY.get(name) ?? 0) + (leftSize(name) - (leftTotals.get(name) ?? 0) * scale) / 2]));
  const rightCursor = new Map(right.map((name) => [name, (rightY.get(name) ?? 0) + (rightSize(name) - (rightTotals.get(name) ?? 0) * scale) / 2]));
  const bands = new Map<string, { y0: number; y1: number }>();
  left.forEach((from) =>
    [...flows]
      .filter((flow) => flow.from === from)
      .sort((x, y) => right.indexOf(x.to) - right.indexOf(y.to))
      .forEach((flow) => {
        bands.set(`${flow.from}|${flow.to}`, { y0: leftCursor.get(from) ?? 0, y1: 0 });
        leftCursor.set(from, (leftCursor.get(from) ?? 0) + flow.count * scale);
      }),
  );
  right.forEach((to) =>
    [...flows]
      .filter((flow) => flow.to === to)
      .sort((x, y) => (bands.get(`${x.from}|${x.to}`)?.y0 ?? 0) - (bands.get(`${y.from}|${y.to}`)?.y0 ?? 0))
      .forEach((flow) => {
        const band = bands.get(`${flow.from}|${flow.to}`);
        if (band) band.y1 = rightCursor.get(to) ?? 0;
        rightCursor.set(to, (rightCursor.get(to) ?? 0) + flow.count * scale);
      }),
  );
  const split = (entry: string) => {
    const [area, sub] = entry.split(" › ");
    return { area, sub };
  };
  const isActive = (flow: { from: string; to: string }) => focus === null || focus === `L|${flow.from}` || focus === `R|${flow.to}`;
  const nodeLabel = (entry: string, x: number, anchor: "start" | "end", y: number, h: number, total: number) => {
    const { area, sub } = split(entry);
    const lines = wrapLabel(sub, 30);
    const lineHeight = 14;
    const startY = y + h / 2 - ((lines.length + 1) * lineHeight) / 2 + lineHeight / 2;
    return (
      <text x={x} textAnchor={anchor} fontSize="12" fill="#222d38">
        {lines.map((line, index) => (
          <tspan key={line} x={x} y={startY + index * lineHeight} fontWeight="700">
            {line}
            {index === lines.length - 1 && <tspan fill="#597694" fontWeight="400"> ({total})</tspan>}
          </tspan>
        ))}
        <tspan x={x} y={startY + lines.length * lineHeight} fontSize="11" fill="#597694">
          {areaShortName[area] ?? area}
        </tspan>
      </text>
    );
  };
  return (
    <div style={{ display: "grid", gap: 10, maxWidth: 980, marginTop: 12 }}>
      <div style={{ fontWeight: 700 }}>Underkategorier som oftest overlapper</div>
      <p style={{ margin: 0, maxWidth: 820, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Til venstre er underkategorien studiet eller kurset har som hovedplassering, til høyre er underkategorien det også vises under som ekstra. Bredden viser antall studier og kurs. De {flows.length} vanligste
        kombinasjonene vises. Hold musepekeren over en underkategori for å se koblingene.
      </p>
      <svg viewBox={`-260 -44 ${width + 520} ${height + 54}`} role="img" aria-label="Overlapp mellom underkategorier" style={{ width: "100%", height: "auto" }} onMouseLeave={() => setFocus(null)}>
        <text x={-8} y={-22} textAnchor="end" fontSize="13" fontWeight="700" fill="#222d38">
          Hovedfagområde
        </text>
        <text x={width + 8} y={-22} textAnchor="start" fontSize="13" fontWeight="700" fill="#222d38">
          Ekstra fagområde
        </text>
        {flows.map((flow) => {
          const band = bands.get(`${flow.from}|${flow.to}`);
          if (!band) return null;
          const h = flow.count * scale;
          const x0 = nodeWidth;
          const x1 = width - nodeWidth;
          const c = (x1 - x0) / 2;
          const gradientId = `overlap-${flows.indexOf(flow)}`;
          const path = `M ${x0} ${band.y0} C ${x0 + c} ${band.y0} ${x1 - c} ${band.y1} ${x1} ${band.y1} L ${x1} ${band.y1 + h} C ${x1 - c} ${band.y1 + h} ${x0 + c} ${band.y0 + h} ${x0} ${band.y0 + h} Z`;
          return (
            <g key={`${flow.from}|${flow.to}`}>
              <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x1} y2={0}>
                  <stop offset="0%" stopColor={overlapColor(split(flow.from).area)} />
                  <stop offset="100%" stopColor={overlapColor(split(flow.to).area)} />
                </linearGradient>
              </defs>
              <path d={path} fill={`url(#${gradientId})`} fillOpacity={isActive(flow) ? 0.5 : 0.1} style={{ transition: "fill-opacity 150ms" }}>
                <title>{`${split(flow.from).sub} + ${split(flow.to).sub}: ${flow.count}`}</title>
              </path>
            </g>
          );
        })}
        {left.map((name) => {
          const y = leftY.get(name) ?? 0;
          const h = leftSize(name);
          return (
            <g key={name} onMouseEnter={() => setFocus(`L|${name}`)} style={{ cursor: "default" }}>
              <rect x={0} y={y} width={nodeWidth} height={h} fill={overlapColor(split(name).area)} />
              {nodeLabel(name, -8, "end", y, h, leftTotals.get(name) ?? 0)}
            </g>
          );
        })}
        {right.map((name) => {
          const y = rightY.get(name) ?? 0;
          const h = rightSize(name);
          return (
            <g key={name} onMouseEnter={() => setFocus(`R|${name}`)} style={{ cursor: "default" }}>
              <rect x={width - nodeWidth} y={y} width={nodeWidth} height={h} fill={overlapColor(split(name).area)} />
              {nodeLabel(name, width + 8, "start", y, h, rightTotals.get(name) ?? 0)}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Antall studier og kurs som har en gitt underkategori, enten som hoved eller ekstra. */
const placedInSub = (area: string, sub: string) => summaryRows.filter((row) => row[6].split("; ").includes(`${area} › ${sub}`)).length;
/** Antall studier og kurs som er plassert i et fagområde, enten som hoved eller ekstra. */
const placedInArea = (area: string) => summaryRows.filter((row) => row[6].split("; ").some((placement) => placement.startsWith(`${area} › `))).length;

const renamedPairs = [
  { from: "Finans, økonomi og styring", to: "Finans, økonomi og regnskap", why: `«Styring» var tvetydig (økonomistyring eller ledelse?). Regnskap er et stort og vanlig søkeord, med egne yrkesløp som revisor og regnskapsfører, og bør bli synlig i navnet. ${placedInSub("Finans, økonomi og regnskap", "Regnskap og revisjon")} studier og kurs har underkategorien Regnskap og revisjon, av ${placedInArea("Finans, økonomi og regnskap")} i fagområdet.` },
  { from: "Digitalisering og Analytics", to: "KI, digitalisering og analytics", why: `KI er et stort og vanlig begrep som mange studier og kurs har som hovedtema, så det bør stå i navnet. ${placedInSub("KI, digitalisering og analytics", "KI")} studier og kurs har underkategorien KI, ved siden av ${placedInSub("KI, digitalisering og analytics", "Data science og analytics")} i Data science og analytics og ${placedInSub("KI, digitalisering og analytics", "Digital transformasjon")} i Digital transformasjon.` },
  { from: "Organisasjonsutvikling og Human Resource Management", to: "HR og organisasjonsutvikling", why: `HR er et mer vanlig begrep i Norge enn «Human Resource Management», og det folk flest søker etter. HR og personalledelse har ${placedInSub("HR og organisasjonsutvikling", "HR og personalledelse")} studier og kurs, og hele fagområdet har ${placedInArea("HR og organisasjonsutvikling")}. Derfor står HR først i navnet.` },
  { from: "Eiendom, varehandel og forretningsjus", to: "Juss, skatt og eiendom", why: `Skatt er et stort og vanlig søkeord som før var gjemt rundt på flere fagområder, og bør bli synlig i navnet. ${placedInSub("Juss, skatt og eiendom", "Skatt og avgift")} studier og kurs har underkategorien Skatt og avgift. Forretningsjus bør bli til kun juss, siden fagområdet har mer enn forretningsjus: ${placedInSub("Juss, skatt og eiendom", "Forretningsjus og rettsvitenskap")} i Forretningsjus og rettsvitenskap, og ${placedInSub("Juss, skatt og eiendom", "Eiendomsmegling")} i Eiendomsmegling. I alt har fagområdet ${placedInArea("Juss, skatt og eiendom")} studier og kurs.` },
  { from: "Ledelse", to: "Ledelse og strategi", why: `Ledelse er det største og mest brukte begrepet, med ${placedInArea("Ledelse og strategi")} studier og kurs i fagområdet. Strategi er også et vanlig søkeord, men har mye overlapp med ledelse, noe som gjør det vanskelig å skille dem. Strategi bør bli synlig i navnet og samles med ledelse.` },
  { from: "Strategi, innovasjon og bærekraft", to: "Innovasjon, bærekraft og logistikk", why: `Strategi bør flyttes til Ledelse og strategi. Logistikk lå tidligere gjemt inne i Finans, økonomi og regnskap, og begrepet bør løftes frem og gjøres mer synlig her. Innovasjon, bærekraft og logistikk er alle vanlige begreper, og fagområdet har ${placedInArea("Innovasjon, bærekraft og logistikk")} studier og kurs: ${placedInSub("Innovasjon, bærekraft og logistikk", "Bærekraft")} i Bærekraft, ${placedInSub("Innovasjon, bærekraft og logistikk", "Innovasjon og entreprenørskap")} i Innovasjon og entreprenørskap og ${placedInSub("Innovasjon, bærekraft og logistikk", "Logistikk og forsyningskjeder")} i Logistikk og forsyningskjeder. Bærekraft er også et tema som går på tvers.` },
];

function RemovedAreasSlide() {
  return (
    <ChangeGroup>
      <SplitRow
        from={[{ label: "Offentlig sektor", kind: "removed" }]}
        color="#e41100"
        to={[
          {
            label: "Helse, skole og barnehage",
            count: areaCount("Helse, skole og barnehage"),
            note: `Offentlig sektor er ikke et fag, og de ${wasIn("Offentlig sektor")} studiene og kursene handlet om svært ulike temaer. De bør fordeles etter faget de handler om. ${originNote("Helse, skole og barnehage")} Helse, skole og barnehage er egne og vanlige fagfelt som bør bli synlige i navnet. «Juss for ledere» bør ligge her, med Juss, skatt og eiendom og Ledelse og strategi som ekstra.`,
          },
          {
            label: "Sikkerhet og beredskap",
            count: areaCount("Sikkerhet og beredskap"),
            note: `${originNote("Sikkerhet og beredskap")} Sikkerhet og beredskap er et eget og vanlig fagfelt som før var skjult inne i Offentlig sektor.`,
          },
          {
            label: "Juss, skatt og eiendom",
            count: areaCount("Juss, skatt og eiendom"),
            note: `${originNote("Juss, skatt og eiendom")} Skatt- og avgiftskursene bør ligge her, der skatt er et stort og vanlig søkeord som bør bli synlig i navnet.`,
          },
        ]}
      />
      <ChangeRow
        from="Prosjektledelse"
        fromKind="removed"
        arrowColor="#e41100"
        to={[{ label: "Ledelse og strategi › Prosjektledelse (underkategori)" }]}
        note={`Prosjektledelse hadde bare ${wasIn("Prosjektledelse")} studier og kurs, for lite til å være et eget fagområde. Prosjektledelse er en del av ledelse og overlapper mye med det, så det bør bli en underkategori i Ledelse og strategi. Der finner de som søker på ledelse det lettere, og ${placedInSub("Ledelse og strategi", "Prosjektledelse")} studier og kurs vil få underkategorien.`}
      />
      <ChangeRow
        from="Internasjonal Business"
        fromKind="removed"
        arrowColor="#e41100"
        to={[
          { label: "Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business" },
          { label: "Ledelse og strategi" },
          { label: "Finans, økonomi og regnskap" },
        ]}
        note={`De ${wasIn("Internasjonal Business")} studiene og kursene bør fordeles på tre fagområder etter faget de handler om. Internasjonal profil er en egenskap ved studiet og ikke et fagområde, og var for lite til å være et eget fagområde. Kultur og internasjonal business bør bli en underkategori i Markedsføring, kommunikasjon og kultur, med ${placedInSub("Markedsføring, kommunikasjon og kultur", "Kultur og internasjonal business")} studier og kurs.`}
      />
    </ChangeGroup>
  );
}

/** Kompakt oversikt over alle fagområdene og underkategoriene deres i to kolonner, med antall studier og kurs (hoved + ekstra) bak hvert navn. */
function AreaOverviewSlide() {
  const byTotal = (x: { main: number; extra: number }, y: { main: number; extra: number }) => y.main + y.extra - (x.main + x.extra);
  const areas = [...areaTree].sort((x, y) => byTotal(x, y));
  return (
    <div style={{ columnCount: 2, columnGap: 24 }}>
      {areas.map(({ area, main, extra, subs }) => (
        <section key={area} style={{ breakInside: "avoid", marginBottom: 12, background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: 6, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", background: "var(--bi-primary-5)", color: "var(--bi-color-primary-text-accent)", fontWeight: 700, fontSize: "0.875rem" }}>
            <AreaIcon area={area} height="1em" />
            <span style={{ flex: 1 }}>{area}</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{main + extra}</span>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: "0.8125rem", lineHeight: 1.3 }}>
            {[...subs]
              .sort((x, y) => byTotal(x[1], y[1]) || x[0].localeCompare(y[0], "nb"))
              .map(([name, count]) => (
                <li key={name} style={{ display: "flex", gap: 8, padding: "2px 10px", borderTop: "1px solid var(--bi-color-primary-stroke-subtle)" }}>
                  <span style={{ flex: 1 }}>{name}</span>
                  <span style={{ color: "var(--bi-color-neutral-text-secondary)", fontVariantNumeric: "tabular-nums" }}>{count.main + count.extra}</span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function AllSubcategoriesSlide() {
  return (
    <div style={{ display: "grid", gap: 40 }}>
      {areaTree.map(({ area }) => (
        <AreaSubcategorySlide key={area} area={area} />
      ))}
    </div>
  );
}

function EnglishNamesSlide() {
  return (
    <>
      <p style={{ margin: "0 0 12px", color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>Forslag til engelske navn, basert på begreper som allerede brukes i titlene på studiene og kurs.</p>
      <table style={{ width: "100%", maxWidth: 720, borderCollapse: "collapse", background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", fontSize: "0.9375rem" }}>
        <tbody>
          {englishNames.map(({ area, subcategories }) => (
            <Fragment key={area.no}>
              <tr style={{ background: "var(--bi-primary-5)", color: "var(--bi-color-primary-text-accent)", fontWeight: 700 }}>
                <td style={{ padding: "5px 12px", width: "50%" }}>{area.no}</td>
                <td style={{ padding: "5px 12px" }}>{area.en}</td>
              </tr>
              {subcategories.map((sub) => (
                <tr key={sub.no} style={{ borderTop: "1px solid var(--bi-color-primary-stroke-subtle)" }}>
                  <td style={{ padding: "3px 12px", color: "var(--bi-color-neutral-text-secondary)" }}>{sub.no}</td>
                  <td style={{ padding: "3px 12px" }}>{sub.en}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** Skjermbilde fra bi.no som viser at hovedplassering allerede brukes: håndlagde, grupperte lister for bachelorstudier på heltid. */
function ManualGroupsSlide() {
  const exampleTitle = "Organisasjonspsykologi, HR og ledelse";
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 820 }}>
      <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
        Grupperte lister med én hovedplassering brukes allerede på bi.no, men de er laget for hånd og ikke fra strukturerte data. På siden for bachelorstudier på heltid står hvert studie under én overskrift, og bare der. «{exampleTitle}» ligger for eksempel under «Markedsføring, kommunikasjon og HR», selv om det også handler om ledelse. Med strukturerte data kan de samme listene lages automatisk fra hovedfagområdet, og studiet kan i tillegg finnes under ekstra fagområder.
      </p>
      <div style={{ display: "grid", gap: 6 }}>
        <div style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>Slik står det i dag: bachelorstudier, heltid</div>
        <img
          src={manualListsImage}
          width={2868}
          height={1368}
          alt="Skjermbilde fra bi.no av bachelorstudier på heltid, gruppert i håndlagde lister: Økonomi, finans og ledelse, Markedsføring, kommunikasjon og HR, Eiendom, jus og økonomi, Data og digital business og Årsenheter"
          style={{ display: "block", width: "100%", height: "auto", borderRadius: 8, border: "1px solid var(--bi-color-primary-stroke-subtle)" }}
        />
      </div>
    </div>
  );
}

/** Deltidskurs på masternivå i ett fagområde, først i én lang liste og så delt opp i underkategorier. Samme utseende som skjermbildet fra bi.no. */
function SubcategoryListPanels() {
  const [view, setView] = useState<"flat" | "grouped">("flat");
  const area = "Finans, økonomi og regnskap";
  const subOf = (row: Row) => row[6].split("; ").map((entry) => entry.split(" › ")).find(([entryArea]) => entryArea === area)?.[1];
  const areaRows = summaryRows.filter((row) => row[3] === "Bachelorkurs" && subOf(row));
  const clean = (title: string) => title.replace(/\u00ad|\(-\)/g, "");
  const byTitle = (x: Row, y: Row) => clean(x[2]).localeCompare(clean(y[2]), "nb");
  const groups = [...new Set(areaRows.map(subOf).filter((sub): sub is string => Boolean(sub)))]
    .map((sub) => ({ sub, list: areaRows.filter((row) => subOf(row) === sub).sort(byTitle) }))
    .sort((x, y) => y.list.length - x.list.length || x.sub.localeCompare(y.sub, "nb"));
  const panel = { background: "var(--bi-color-primary-background)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: 8, padding: "20px 24px", minWidth: 0 } as const;
  const item = (row: Row, rowIndex: number) => {
    return (
      <li key={`${row[2]}-${row[3]}-${rowIndex}`} style={{ display: "flex", alignItems: "baseline", gap: 10, fontSize: "0.875rem", lineHeight: 1.35 }}>
        <span aria-hidden="true" style={{ flex: "none", width: 6, height: 6, borderRadius: "50%", background: treeColors.mainArea, transform: "translateY(-1px)" }} />
        <span style={{ color: "var(--bi-color-neutral-text)" }}>
          <span style={{ borderBottom: "2px solid var(--bi-primary-50)", fontWeight: 500 }}>{clean(row[2])}</span>
        </span>
      </li>
    );
  };
  const listStyle = { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10 } as const;
  const caption = (text: string) => <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>{text}</div>;
  /** Fordeler gruppene på tre kolonner så de blir omtrent like lange. */
  const columnCount = 3;
  const columns: (typeof groups)[] = Array.from({ length: columnCount }, () => []);
  const heights = Array.from({ length: columnCount }, () => 0);
  for (const group of groups) {
    const target = heights.indexOf(Math.min(...heights));
    columns[target].push(group);
    heights[target] += group.list.length + 3;
  }
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 1180 }}>
      <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
        {labelled("Før", barWithNumber({ key: "l-before", value: areaRows.length, color: "#c8d1db", label: "Én lang liste uten underkategorier" }, 100))}
        {labelled("Nå", barWithLegend(groups.map(({ sub, list }, index) => ({ key: sub, value: list.length, color: blueShades[index % blueShades.length], label: sub }))))}
      </div>
      <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
        <div style={{ fontWeight: 700 }}>Eksempel: bachelorkurs (deltid) i {area} ({areaRows.length})</div>
        <div style={{ display: "flex", gap: 8, margin: "4px 0" }}>
          <Button size="medium" variant={view === "flat" ? "filled" : "outlined"} aria-pressed={view === "flat"} onClick={() => setView("flat")}>
            Uten underkategorier
          </Button>
          <Button size="medium" variant={view === "grouped" ? "filled" : "outlined"} aria-pressed={view === "grouped"} onClick={() => setView("grouped")}>
            Med underkategorier
          </Button>
        </div>
        {view === "flat" ? (
          <div style={{ display: "grid", gap: 6 }}>
            {caption("Én lang liste")}
            <div style={panel}>
              <ul style={listStyle}>{[...areaRows].sort(byTitle).map(item)}</ul>
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 6 }}>
            {caption("Samme kurs, delt i grupper")}
            <div style={{ ...panel, display: "grid", gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`, gap: 32 }}>
              {columns.map((column, columnIndex) => (
                <div key={columnIndex} style={{ display: "grid", gap: 22, alignContent: "start" }}>
                  {column.map(({ sub, list }) => (
                    <div key={sub} style={{ display: "grid", gap: 10 }}>
                      <div style={{ fontFamily: "var(--bi-font-family-brand)", fontSize: "1.0625rem", fontWeight: 600, color: "var(--bi-color-neutral-text)" }}>{sub}</div>
                      <ul style={listStyle}>{list.map(item)}</ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WhyBetter() {
  const { before, after, extras, subs, withSeveral, withoutArea } = beforeAfter;
  const { total, maxCount, percent } = beforeAfterScale();
  return (() => {
          const withOne = total - withoutArea - withSeveral;
          const HRNAME = "Organisasjonsutvikling og Human Resource Management";
          const HRNEW = "HR og organisasjonsutvikling";
          const bothBefore = summaryRows.filter((row) => row[4].split("; ").includes("Ledelse") && row[4].split("; ").includes(HRNAME)).length;
          const onlyLedelseBefore = summaryRows.filter((row) => row[4].split("; ").includes("Ledelse") && !row[4].split("; ").includes(HRNAME)).length;
          const onlyHrBefore = summaryRows.filter((row) => !row[4].split("; ").includes("Ledelse") && row[4].split("; ").includes(HRNAME)).length;
          const touches = (row: Row, area: string) => row[6].split("; ").some((entry) => entryArea(entry) === area);
          const ledelseWithHr = summaryRows.filter((row) => row[0] === "Ledelse og strategi" && touches(row, HRNEW)).length;
          const ledelseOnly = summaryRows.filter((row) => row[0] === "Ledelse og strategi" && !touches(row, HRNEW)).length;
          const hrWithLedelse = summaryRows.filter((row) => row[0] === HRNEW && touches(row, "Ledelse og strategi")).length;
          const hrOnly = summaryRows.filter((row) => row[0] === HRNEW && !touches(row, "Ledelse og strategi")).length;
          const missingRows = summaryRows.filter((row) => row[4] === "–");
          const missingMap = new Map<string, number>();
          for (const row of missingRows) missingMap.set(row[0], (missingMap.get(row[0]) ?? 0) + 1);
          const missingParts = [...missingMap].sort((x, y) => y[1] - x[1]);
          const areaMain = (area: string) => after.get(area)?.count ?? 0;
          const areaExtra = (area: string) => [...(extras.get(area)?.values() ?? [])].reduce((sum, value) => sum + value, 0);
          const withExtraRows = summaryRows.filter((row) => row[6].split("; ").some((entry) => entryArea(entry) !== row[0])).length;
          const placementsBefore = [...before].filter(([name]) => name !== noOldArea).reduce((sum, [, value]) => sum + value.count, 0);
          const placementsNow = summaryRows.reduce((sum, row) => sum + row[6].split("; ").length, 0);
          const withExtraCount = placementsNow - total;
          const industryMap = new Map<string, number>();
          for (const row of summaryRows) if (row[9] !== "–") industryMap.set(row[9], (industryMap.get(row[9]) ?? 0) + 1);
          const industryParts = [...industryMap].sort((x, y) => y[1] - x[1]);
          const industryTotal = industryParts.reduce((sum, [, value]) => sum + value, 0);
          const sizesBefore = [...before].filter(([name]) => name !== noOldArea).sort((x, y) => y[1].count - x[1].count).map(([name, value]) => [name, value.count] as [string, number]);
          const sizesAfter = [...after].sort((x, y) => y[1].count - x[1].count).map(([name, value]) => [name, value.count] as [string, number]);
          const ratioBefore = Math.round(sizesBefore[0][1] / sizesBefore[sizesBefore.length - 1][1]);
          const ratioAfter = Math.round(sizesAfter[0][1] / sizesAfter[sizesAfter.length - 1][1]);
          const describeSizes = (sizes: [string, number][]) => {
            const values = sizes.map(([, value]) => value).sort((x, y) => x - y);
            const mid = Math.floor(values.length / 2);
            const median = values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
            const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
            const deviation = Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length);
            return { min: values[0], max: values[values.length - 1], median, mean, spread: values[values.length - 1] - values[0], variation: deviation / mean };
          };
          const statsBefore = describeSizes(sizesBefore);
          const statsAfter = describeSizes(sizesAfter);
          const sizesFull = [...after].map(([name, value]) => [name, value.count + areaExtra(name)] as [string, number]);
          const statsFull = describeSizes(sizesFull);
          const sizesSubs: [string, number][] = [...subs.entries()].flatMap(([area, map]) => [...map].map(([name, value]) => [`${area} › ${name}`, value.main + value.extra] as [string, number]));
          const statsSubs = describeSizes(sizesSubs);
          const dotValues = { full: sizesFull.map(([, value]) => value), before: sizesBefore.map(([, value]) => value), after: sizesAfter.map(([, value]) => value), subs: sizesSubs.map(([, value]) => value) };
          const oneDecimal = (value: number) => (Math.round(value * 10) / 10).toString().replace(".", ",");
          return (
            <Carousel
              deck={{ id: "hvorfor", title: "Hvorfor bør dette gjøres?" }}
              heading={<h3 id="hvorfor" style={{ ...summaryPartHeading, margin: 0 }}>Hvorfor bør dette gjøres?</h3>}
              slides={[
            {
              title: "Mindre grupper - Bedre navigasjon",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`Forskjellen mellom den største og den minste gruppen blir ${statsAfter.spread} mellom de nye fagområdene og ${statsSubs.spread} mellom underkategoriene, mot ${statsBefore.spread} mellom de gamle fagområdene (${ratioAfter}× mot ${ratioBefore}× for fagområdene).`}</p>
                <div style={{ display: "grid", gap: 14, padding: "4px 0 2px" }}>
                  {(
                    [
                      ["Fagområder nå", statsBefore, "#c8d1db", dotValues.before],
                      ["Reell størrelse på fagområder nå", statsFull, "#042f5b", dotValues.full],
                      ["Fagområder forslag", statsAfter, "#0b4db4", dotValues.after],
                      ["Underkategorier forslag", statsSubs, "#6196f4", dotValues.subs],
                    ] as [string, ReturnType<typeof describeSizes>, string, number[]][]
                  ).map(([label, stats, color, dots]) => (
                    <div key={label} style={{ display: "grid", gridTemplateColumns: "220px minmax(0, 1fr)", gap: 8, alignItems: "center", fontSize: "0.8125rem" }}>
                      <span style={{ color: "var(--bi-color-neutral-text-secondary)", whiteSpace: "nowrap" }}>{label}</span>
                      <div style={{ position: "relative", height: 34, marginRight: 14 }}>
                        <div style={{ position: "absolute", left: 0, right: 0, top: 14, height: 1, background: "var(--bi-color-primary-stroke)" }} />
                        {dots.map((value, dotIndex) => (
                          <div key={dotIndex} title={`${value}`} style={{ position: "absolute", left: `calc(${(value / maxCount) * 100}% - 3px)`, top: 12, width: 6, height: 6, borderRadius: "50%", background: color, opacity: 0.55 }} />
                        ))}
                        <div title={`Fra ${stats.min} til ${stats.max}`} style={{ position: "absolute", left: `${(stats.min / maxCount) * 100}%`, width: `${((stats.max - stats.min) / maxCount) * 100}%`, top: 8, height: 14, borderRadius: 7, background: color, opacity: 0.55 }} />
                        <div title={`Minste: ${stats.min}`} style={{ position: "absolute", left: `${(stats.min / maxCount) * 100}%`, top: 6, width: 3, height: 18, background: color }} />
                        <div title={`Største: ${stats.max}`} style={{ position: "absolute", left: `calc(${(stats.max / maxCount) * 100}% - 3px)`, top: 6, width: 3, height: 18, background: color }} />
                        <div title={`Median: ${oneDecimal(stats.median)}`} style={{ position: "absolute", left: `calc(${(stats.median / maxCount) * 100}% - 6px)`, top: 9, width: 12, height: 12, borderRadius: "50%", background: "var(--bi-basic-white)", border: `3px solid ${color}` }} />
                        <div title={`Gjennomsnitt: ${oneDecimal(stats.mean)}`} style={{ position: "absolute", left: `calc(${(stats.mean / maxCount) * 100}% - 1px)`, top: 2, width: 2, height: 22, background: "#042f5b" }} />
                        <span style={{ position: "absolute", left: `${(stats.mean / maxCount) * 100}%`, top: 24, fontSize: "0.6875rem", fontWeight: 700, color: "#042f5b", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>{oneDecimal(stats.mean)}</span>
                        <span style={{ position: "absolute", left: `${(stats.min / maxCount) * 100}%`, top: 24, fontSize: "0.6875rem", color: "var(--bi-color-neutral-text-secondary)", transform: "translateX(-50%)" }}>{stats.min}</span>
                        <span style={{ position: "absolute", left: `${(stats.max / maxCount) * 100}%`, top: 24, fontSize: "0.6875rem", color: "var(--bi-color-neutral-text-secondary)", transform: "translateX(-50%)" }}>{stats.max}</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 14px", color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>
                    <span>● Hver gruppe</span>
                    <span>▬ Fra minste til største</span>
                    <span>◯ Median</span>
                    <span style={{ color: "#042f5b" }}>| Gjennomsnitt (tallet i fet skrift)</span>
                  </div>
                </div>
              </div>
              ),
            },
            {
              title: "Løfte frem skjulte fagområder",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{"«Offentlig sektor» skjulte tre ulike fagområder: helse, juss og sikkerhet. Nå bør hvert tema få sin egen inngang, og Juss, skatt og eiendom bør i tillegg samle kurs som før lå spredt i andre fagområder."}</p>
                <PublicSectorSankey />
              </div>
              ),
            },
            {
              title: "Flere innganger, færre blindveier",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <div style={{ fontWeight: 700 }}>Flere plasseringer</div>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`Før var det ${placementsBefore} plasseringer, uten prioritet. Nå bør alle få en hovedplassering, og ${withExtraCount} ekstra plasseringer vil gjøre at studier og kurs også kan finnes i et nærliggende fagområde.`}</p>
                {labelled("Før", barWithNumber({ key: "p", value: placementsBefore, color: "#c8d1db", label: "Plasseringer før" }, (placementsBefore / placementsNow) * 100))}
                {labelled(
                  "Nå",
                  barWithLegend(
                    [
                      { key: "m", value: total, color: "#0b4db4", label: "Hovedfagområde", legend: "hovedfagområde" },
                      { key: "e", value: placementsNow - total, color: "#9ec0f1", label: "Ekstra fagområde", legend: "ekstra fagområde" },
                    ],
                    100,
                  ),
                )}
                <div style={{ fontWeight: 700, marginTop: 8 }}>Ingen ukategoriserte studier eller kurs</div>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`${missingRows.length} studier og kurs hadde ikke noe fagområde på bi.no. Nå bør de fordeles på ${missingParts.length} fagområder.`}</p>
                {labelled("Før", <span style={{ lineHeight: "14px" }}>Hadde ikke fagområde</span>)}
                {labelled("Nå", barWithNumber({ key: "missing-now", value: missingRows.length, color: "#0b4db4", label: "Har fagområde nå" }, 100))}
                <div style={{ fontWeight: 700, marginTop: 8 }}>Bransjekategorier for B2B</div>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`${industryTotal} studier og kurs er rettet mot en bestemt bransje. De bør kunne finnes via bransjefilteret og en etikett, uten at bransjen er et eget fagområde.`}</p>
                {labelled("Før", <span style={{ lineHeight: "14px" }}>Hadde ikke bransjekategori</span>)}
                {labelled("Nå", barWithNumber({ key: "industry-now", value: industryTotal, color: "#0b4db4", label: "Har bransjekategori nå" }, 100))}
              </div>
              ),
            },
            {
              title: "Forbedret søk og SEO",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                {(() => {
                  const oldAreaCount = [...before.keys()].filter((name) => name !== noOldArea).length;
                  const newAreaCount = after.size;
                  const subCount = [...subs.values()].reduce((sum, map) => sum + map.size, 0);
                  return (
                    <>
                      <div style={{ fontWeight: 700 }}>Temasider</div>
                      <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
                        {`Før var det ${oldAreaCount} fagområder, og med forslaget blir det ${newAreaCount} fagområder og ${subCount} underkategorier. Det gjør det mulig å ha egne temasider for hvert fagområde og hver underkategori, som også hjelper med søk og navigasjon.`}
                      </div>
                      {labelled("Før", barWithNumber({ key: "pages-before", value: oldAreaCount, color: "#c8d1db", label: "Fagområder før" }, (oldAreaCount / (newAreaCount + subCount)) * 100))}
                      {labelled(
                        "Nå",
                        barWithLegend(
                          [
                            { key: "pages-areas", value: newAreaCount, color: "#0b4db4", label: "Fagområder", legend: "fagområder" },
                            { key: "pages-subs", value: subCount, color: "#9ec0f1", label: "Underkategorier", legend: "underkategorier" },
                          ],
                          100,
                        ),
                      )}
                      <div style={{ fontWeight: 700, marginTop: 8 }}>Søkbare ord</div>
                    </>
                  );
                })()}
                {(() => {
                  const stopWords = new Set(["og", "i", "for", "av", "på", "til", "med", "en", "et", "er"]);
                  const wordsOf = (text: string) => [...new Set((text.toLowerCase().match(/[a-zæøåéü0-9]+/g) ?? []).filter((word) => !stopWords.has(word)))];
                  const oldAreas = [...before.keys()].filter((name) => name !== noOldArea);
                  const uniqueBefore = new Set(oldAreas.flatMap(wordsOf)).size;
                  const nameWordSet = new Set(areaTree.flatMap(({ area }) => wordsOf(area)));
                  const subWordSet = new Set([...subs.values()].flatMap((map) => [...map.keys()].flatMap(wordsOf)).filter((word) => !nameWordSet.has(word)));
                  const uniqueNow = nameWordSet.size + subWordSet.size;
                  return (
                    <>
                      <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>
                        {`Antall ulike søkbare ord i navnene på fagområdene og underkategoriene (uten småord som «og»). Før var det ${uniqueBefore} ord, og med forslaget blir det ${uniqueNow}.`}
                      </div>
                      {labelled("Før", barWithNumber({ key: "words-before", value: uniqueBefore, color: "#c8d1db", label: "Ord i fagområdene før" }, (uniqueBefore / uniqueNow) * 100))}
                      {labelled(
                        "Nå",
                        barWithLegend(
                          [
                            { key: "words-names", value: nameWordSet.size, color: "#0b4db4", label: "Ord i fagområdene", legend: "ord i fagområdene" },
                            { key: "words-subs", value: subWordSet.size, color: "#9ec0f1", label: "Ord i underkategoriene", legend: "ord i underkategoriene" },
                          ],
                          100,
                        ),
                      )}
                    </>
                  );
                })()}
              </div>
              ),
            },
            {
              title: "Navnene sier mer om innholdet",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{"Seks fagområder bør få navn som beskriver innholdet bedre, og Markedsføring, kommunikasjon og kultur beholder navnet. «Offentlig sektor» bør deles opp, og to små fagområder bør bli underkategorier. Navnene bruker store og vanlige søkeord og begreper, og tallene viser hvor mange studier og kurs som ligger i hver del. For de nye fagområdene er det antallet med fagområdet som hovedfagområde."}</p>
                <div style={{ display: "grid", gap: 12 }}>
                  {renamedPairs.map(({ from, to, why }) => (
                    <div key={from} data-pair-row="" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 44px minmax(0, 1fr)", alignItems: "center", columnGap: 8, rowGap: 4 }}>
                      <span style={{ justifySelf: "start" }}>
                        <AreaPill label={shortOldName(from)} kind="old" />
                      </span>
                      <ChangeArrow />
                      <span style={{ justifySelf: "start" }}>
                        <AreaPill label={to} kind="new" count={areaCount(to)} />
                      </span>
                      <div style={{ gridColumn: 3, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{why}</div>
                    </div>
                  ))}
                  {[
                    {
                      from: "Offentlig sektor",
                      to: ["Helse, skole og barnehage", "Sikkerhet og beredskap"],
                      why: "Offentlig sektor er ikke et fag og bestod av mange studier og kurs innad helse, jus, skatt og sikkerhet som hadde lite til felles. De nye navnene bør løfte disse fagområdene frem.",
                    },
                    {
                      from: "Internasjonal Business",
                      to: ["Markedsføring, kommunikasjon og kultur › Kultur og internasjonal business", "Ledelse og strategi", "Finans, økonomi og regnskap"],
                      why: "Internasjonal profil er en egenskap ved studiene og kursene, ikke et fagområde. Internasjonal Business var for lite til å være et eget fagområde og var spredt på mange temaer. Studiene og kursene bør plasseres i tre fagområder, og Kultur og internasjonal business bør bli en underkategori.",
                    },
                    {
                      from: "Prosjektledelse",
                      to: ["Ledelse og strategi › Prosjektledelse"],
                      why: "Var for lite til å være et eget fagområde og hører hjemme i Ledelse og strategi. Bør bli en underkategori.",
                    },
                  ].map(({ from, to, why }) => (
                    <div key={from} data-pair-row="" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 44px minmax(0, 1fr)", alignItems: "center", columnGap: 8, rowGap: 4 }}>
                      <span style={{ justifySelf: "start" }}>
                        <AreaPill label={from} kind="old" count={before.get(from)?.count} strike />
                      </span>
                      <ChangeArrow />
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minWidth: 0 }}>
                        {to.map((area) => (
                          <span key={area} style={{ padding: "4px 10px", border: "1px solid var(--bi-primary-20)", borderRadius: 4, background: "var(--bi-primary-5)", color: "var(--bi-color-primary-text-accent)" }}>
                            {area}
                          </span>
                        ))}
                      </div>
                      <div style={{ gridColumn: 3, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{why}</div>
                    </div>
                  ))}
                  <div data-pair-row="" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 44px minmax(0, 1fr)", alignItems: "center", columnGap: 8, rowGap: 4 }}>
                    <span style={{ justifySelf: "start" }}>
                      <AreaPill label="Markedsføring, kommunikasjon og kultur" kind="same" />
                    </span>
                    <ChangeArrow />
                    <span style={{ justifySelf: "start" }}>
                      <AreaPill label="Markedsføring, kommunikasjon og kultur" kind="same" count={areaCount("Markedsføring, kommunikasjon og kultur")} />
                    </span>
                    <div style={{ gridColumn: 3, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>Uendret navn.</div>
                  </div>
                </div>
              </div>
              ),
            },
            { title: "Fjernede fagområder", content: <RemovedAreasSlide /> },
            {
              title: "Prioriterte fagområder → Grupperte lister",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`Før manglet ${percent(withoutArea)} fagområde, og ${percent(withSeveral)} hadde flere uten prioritet. Nå bør alle få ett hovedfagområde (*), og da kan en liste deles opp i grupper i stedet for å vises som én lang liste.`}</p>
                {labelled(
                  "Før",
                  barWithLegend([
                    { key: "none", value: withoutArea, color: "#c8d1db", label: "Manglet fagområde", legend: "manglet" },
                    { key: "several", value: withSeveral, color: "#9ec0f1", label: "Flere fagområder uten prioritet", legend: "flere, uten prioritet" },
                    { key: "one", value: withOne, color: "#0b4db4", label: "Ett fagområde", legend: "ett fagområde" },
                  ]),
                )}
                {labelled("Nå", barWithLegend([{ key: "all", value: total, color: "#0b4db4", label: "Ett hovedfagområde", legend: "ett hovedfagområde" }]))}
                <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
                  <div style={{ fontWeight: 700 }}>Eksempel: bachelorstudier, heltid</div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <figure style={{ flex: "1408 1 0", margin: 0, display: "grid", gap: 6, minWidth: 0 }}>
                      <figcaption style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>Uten grupper: alle studiene i én lang liste</figcaption>
                      <img src={ungroupedListImage} width={1408} height={1264} alt="Alle bachelorstudier på heltid i én lang liste uten grupper" style={{ display: "block", width: "100%", height: "auto", borderRadius: 8, border: "1px solid var(--bi-color-primary-stroke-subtle)" }} />
                    </figure>
                    <ArrowRightIcon aria-hidden="true" style={{ flex: "none", alignSelf: "center", width: 32, height: 32, color: "#0b4db4" }} />
                    <figure style={{ flex: "2868 1 0", margin: 0, display: "grid", gap: 6, minWidth: 0 }}>
                      <figcaption style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>Med grupper: samme studier, gruppert etter hovedfagområde</figcaption>
                      <img src={manualListsImage} width={2868} height={1368} alt="Bachelorstudier på heltid gruppert i lister med overskrifter" style={{ display: "block", width: "100%", height: "auto", borderRadius: 8, border: "1px solid var(--bi-color-primary-stroke-subtle)" }} />
                    </figure>
                  </div>
                </div>
              </div>
              ),
            },
            { title: "Gjøres allerede manuelt", content: <ManualGroupsSlide /> },
            {
              title: "Bygger videre på eksisterende struktur",
              content: <KeepAreaSlide />,
            },
            { title: "Underkategorier → Grupperte lister", content: <SubcategoryListPanels /> },
            { title: "Underkategorier og begrunnelse", content: <AllSubcategoriesSlide /> },
            {
              title: "Ledelse og strategi samler ledelse og strategi",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`Ledelse og strategi har ${areaMain("Ledelse og strategi")} studier og kurs som hovedfagområde og ${areaExtra("Ledelse og strategi")} til som ekstra, fra fag der ledelse eller strategi er en viktig del. Strategi bør ikke lenger være et eget tema sammen med innovasjon og bærekraft, men ligge i underkategorien Strategisk ledelse. Den som leter i Ledelse og strategi, finner dem alle.`}</p>
                <LedelseSankey />
                <div style={{ fontWeight: 700, marginTop: 8 }}>Grensen mellom Ledelse og HR blir tydeligere</div>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{"Ledelse bør eie lederrollen, og HR bør eie organisasjonen og medarbeiderne. Før lå mange i begge uten at det sto hvilket som var viktigst."}</p>
                {labelled(
                  "Før",
                  barWithLegend([
                    { key: "ol", value: onlyLedelseBefore, color: "#0b4db4", label: "Bare Ledelse" },
                    { key: "both", value: bothBefore, color: "#c8d1db", label: "I både Ledelse og HR", legend: "begge, uten prioritet" },
                    { key: "oh", value: onlyHrBefore, color: "#9ec0f1", label: "Bare HR" },
                  ]),
                )}
                {labelled(
                  "Nå",
                  barWithLegend([
                    { key: "lo", value: ledelseOnly, color: "#0b4db4", label: "Ledelse og strategi" },
                    { key: "lh", value: ledelseWithHr, color: "#6196f4", label: "Ledelse og strategi, med HR som ekstra fagområde" },
                    { key: "hl", value: hrWithLedelse, color: "#c5d9f7", label: "HR, med Ledelse og strategi som ekstra fagområde" },
                    { key: "ho", value: hrOnly, color: "#9ec0f1", label: "HR" },
                  ]),
                )}
                <div style={{ fontWeight: 700, marginTop: 8 }}>Tre eksempler: før og nå</div>
                <BeforeAfterExamples />
              </div>
              ),
            },
            {
              title: "Forhindre inkonsekvent kategorisering",
              content: <ConsistentCategorisationSlide />,
            },
            { title: "Tverrgående studier og kurs har egne underkategorier", content: <CrossCuttingSlide /> },
            {
              title: "Overlapp er synlig i stedet for skjult",
              content: (
              <div style={{ display: "grid", gap: 12, maxWidth: 820 }}>
                <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{`${withExtraRows} av ${total} studier og kurs (${percent(withExtraRows)}) bør få ekstra fagområde, og koblingene kan utforskes i diagrammene over. Før hadde ${percent(withSeveral)} flere fagområder, men uten å si hvilket som var viktigst.`}</p>
                {labelled("Før", barWithLegend([{ key: "several", value: withSeveral, color: "#9ec0f1", label: "Flere fagområder uten prioritet", legend: "flere, uten prioritet" }, { key: "rest", value: total - withSeveral, color: "#c8d1db", label: "Ett eller ingen", legend: "ett eller ingen" }]))}
                {labelled("Nå", barWithLegend([{ key: "extra", value: withExtraRows, color: "#9ec0f1", label: "Hoved og ekstra", legend: "hoved og ekstra fagområde" }, { key: "main", value: total - withExtraRows, color: "#0b4db4", label: "Bare hovedfagområde", legend: "bare hovedfagområde" }]))}
              </div>
              ),
            },
            { title: "Status", content: <StatusOverview rows={summaryRows} /> },
            { title: "Engelske navn", content: <EnglishNamesSlide /> },
            {
              title: "Oppsummering",
              content: (
                <SectionSummary
                  items={[
                    { title: "Mindre grupper - Bedre navigasjon", text: "Gruppene blir jevnere i størrelse, og underkategoriene gjør dem enda mindre." },
                    { title: "Løfte frem skjulte fagområder", text: "Offentlig sektor skjulte helse, juss og sikkerhet. Nå bør hvert tema få sin egen inngang." },
                    { title: "Flere innganger, færre blindveier", text: "Ekstra fagområder gir flere plasseringer, så studier og kurs også kan finnes i nærliggende fagområder." },
                    { title: "Forbedret søk og SEO", text: "Flere temasider og søkbare ord gjennom fagområder og underkategorier." },
                    { title: "Navnene sier mer om innholdet", text: "Nye navn bør beskrive innholdet bedre, og små fagområder bør bli underkategorier." },
                    { title: "Prioriterte fagområder → Grupperte lister", text: "Ett hovedfagområde per studie og kurs gjør at lister kan grupperes i stedet for å vises som én lang liste." },
                    { title: "Bygger videre på eksisterende struktur", text: "De fleste beholder hovedfagområdet sitt, og få blir flyttet til et annet." },
                    { title: "Underkategorier → Grupperte lister", text: "Underkategorier deler lange lister i oversiktlige grupper." },
                    { title: "Ledelse og strategi samler ledelse og strategi", text: "Strategi bør ligge i Ledelse og strategi, og grensen mot HR blir tydeligere." },
                    { title: "Forhindre inkonsekvent kategorisering", text: "Felles regler: ett hovedfagområde med underkategori, og ekstra fagområder for bredden." },
                    { title: "Overlapp er synlig i stedet for skjult", text: "Ekstra fagområder viser hvor studier og kurs overlapper, og hvilket fagområde som er viktigst." },
                  ]}
                />
              ),
            },
              ]}
            />
          );
        })();
}

export const shuffleIndexes = (length: number) => {
  const order = Array.from({ length }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
};

export const ROUNDS = 10;
export const POINTS_PER_ROUND = 2.5;
export const fmtPoints = (points: number) => points.toLocaleString("nb-NO");

const grades: { min: number; letter: string; emoji: string; motion: string; title: string; text: string }[] = [
  { min: 22.5, letter: "A", emoji: "🏆", motion: "grade-bounce 1.8s ease-in-out", title: "Fagområde-guru", text: "Du finner studiene og kursene i søvne. Strukturen fungerer for deg!" },
  { min: 18, letter: "B", emoji: "🧭", motion: "grade-sway 3s ease-in-out", title: "Trygg navigatør", text: "Nesten helt i mål. Du leser kartet godt." },
  { min: 14.5, letter: "C", emoji: "🔍", motion: "grade-search 3.2s linear", title: "Nysgjerrig oppdager", text: "Du finner det meste, og du er godt på vei. Litt mer utforsking, så sitter strukturen." },
  { min: 10, letter: "D", emoji: "🗺️", motion: "grade-drift 4s ease-in-out", title: "Turist i landskapet", text: "Du er på rett vei, men noen steder er litt vanskelige å finne." },
  { min: 6, letter: "E", emoji: "🧪", motion: "grade-wiggle 1.6s ease-in-out", title: "Rask på labben", text: "Du er i gang! Her er det mye å utforske." },
  { min: 0, letter: "F", emoji: "😵‍💫", motion: "grade-spin 3s ease-in-out", title: "Villfaren, men modig", text: "Det var en tøff runde. Prøv igjen, så sitter det snart." },
];

const emojiScatter = [
  { left: 5, top: 7, size: 2.6, rotate: -14, delay: 0 },
  { left: 90, top: 5, size: 3.2, rotate: 12, delay: 0.7 },
  { left: 17, top: 27, size: 3.6, rotate: 8, delay: 1.3 },
  { left: 80, top: 24, size: 2.3, rotate: -20, delay: 0.4 },
  { left: 4, top: 50, size: 3, rotate: 18, delay: 1.1 },
  { left: 92, top: 46, size: 3.4, rotate: -8, delay: 1.7 },
  { left: 14, top: 72, size: 2.4, rotate: -22, delay: 0.5 },
  { left: 84, top: 70, size: 3.1, rotate: 15, delay: 0.2 },
  { left: 6, top: 90, size: 3.3, rotate: 10, delay: 1.5 },
  { left: 93, top: 88, size: 2.5, rotate: -12, delay: 0.9 },
];

const gradeFor = (score: number) => grades.find((grade) => score >= grade.min) ?? grades[grades.length - 1];

const gradeSuffix = (score: number) => {
  const index = grades.findIndex((grade) => score >= grade.min);
  const grade = grades[index] ?? grades[grades.length - 1];
  if (grade.letter === "F") return "";
  const max = index === 0 ? ROUNDS * POINTS_PER_ROUND : grades[index - 1].min - 0.5;
  return score > max - 1 ? "+" : score < grade.min + 1 ? "−" : "";
};

const confettiColors = ["var(--bi-primary-90)", "var(--bi-primary-60)", "var(--bi-primary-40)", "var(--bi-primary-20)", "var(--bi-secondary-50)", "var(--bi-success-50)", "var(--bi-info-40)"];
const confettiPieces = Array.from({ length: 44 }, (_, index) => ({
  left: (index * 53) % 100,
  delay: ((index * 37) % 20) / 10,
  duration: 2.4 + ((index * 17) % 15) / 10,
  size: 6 + ((index * 7) % 7),
  color: confettiColors[index % confettiColors.length],
  rotate: (index * 47) % 360,
}));

/** topTitle: navnet på toppkarakteren, som kan være eget for hver quiz. */
export function GradeScreen({ score, roundPoints, onRestart, topTitle }: { score: number; roundPoints: number[]; onRestart: () => void; topTitle?: string }) {
  const found = gradeFor(score);
  const grade = topTitle && found.letter === "A" ? { ...found, title: topTitle } : found;
  const suffix = gradeSuffix(score);
  const max = ROUNDS * POINTS_PER_ROUND;
  const celebrate = grade.min >= 14.5;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const chipColor = (points: number) => (points >= 2.5 ? "var(--bi-primary-50)" : points >= 1.5 ? "var(--bi-primary-40)" : points >= 1 ? "var(--bi-primary-20)" : "var(--bi-neutral-20)");
  return (
    <div style={{ position: "relative", overflow: "hidden", background: "var(--bi-color-primary-background)", borderRadius: "var(--bi-radius-xl)", padding: "40px 28px 36px" }}>
      <style>{`
        @keyframes grade-pop { 0% { transform: scale(0.2) rotate(-12deg); opacity: 0; } 60% { transform: scale(1.18) rotate(4deg); opacity: 1; } 100% { transform: scale(1) rotate(0); opacity: 1; } }
        @keyframes grade-bounce { 0%, 100% { transform: translateY(0) scale(1); } 35% { transform: translateY(-20px) scale(1.12); } 55% { transform: translateY(0) scale(0.94); } }
        @keyframes grade-sway { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(28deg); } }
        @keyframes grade-search { 0% { transform: translate(12px, 0); } 25% { transform: translate(0, 12px); } 50% { transform: translate(-12px, 0); } 75% { transform: translate(0, -12px); } 100% { transform: translate(12px, 0); } }
        @keyframes grade-drift { 0%, 100% { transform: translateX(-14px) rotate(-8deg); } 50% { transform: translateX(14px) rotate(8deg); } }
        @keyframes grade-wiggle { 0%, 100% { transform: rotate(-14deg); } 50% { transform: rotate(14deg); } }
        @keyframes grade-spin { 0% { transform: rotate(0deg); } 70%, 100% { transform: rotate(360deg); } }
        @keyframes grade-fall { 0% { transform: translateY(-30px) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(420px) rotate(540deg); opacity: 0; } }
        @keyframes grade-ring { from { stroke-dashoffset: ${circumference}; } }
        @media (prefers-reduced-motion: reduce) { .grade-anim { animation: none !important; } }
      `}</style>
      {celebrate &&
        confettiPieces.map((piece, index) => (
          <span
            key={index}
            className="grade-anim"
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: `${piece.left}%`,
              width: piece.size,
              height: piece.size * 0.6,
              background: piece.color,
              borderRadius: 2,
              transform: `rotate(${piece.rotate}deg)`,
              opacity: 0,
              animation: `grade-fall ${piece.duration}s ${piece.delay}s ease-in infinite`,
              pointerEvents: "none",
            }}
          />
        ))}
      {emojiScatter.map((spot, index) => (
        <div key={index} aria-hidden="true" style={{ position: "absolute", left: `${spot.left}%`, top: `${spot.top}%`, transform: `rotate(${spot.rotate}deg)`, pointerEvents: "none" }}>
          <div className="grade-anim" style={{ fontSize: `${spot.size}rem`, lineHeight: 1, animation: `${grade.motion} ${-spot.delay}s infinite` }}>
            {grade.emoji}
          </div>
        </div>
      ))}
      <div style={{ position: "relative", display: "grid", justifyItems: "center", gap: 14, textAlign: "center" }}>
        <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>Ferdig! Her er karakteren din etter {ROUNDS} spørsmål</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
        <div className="grade-anim" style={{ position: "relative", width: 180, height: 180, animation: "grade-pop 0.8s cubic-bezier(0.2, 0.9, 0.3, 1.2) both" }}>
          <svg width="180" height="180" viewBox="0 0 180 180" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
            <circle cx="90" cy="90" r={radius} fill="var(--bi-basic-white)" stroke="var(--bi-color-primary-stroke-subtle)" strokeWidth="14" />
            <circle
              className="grade-anim"
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="var(--bi-primary-50)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - Math.max(0, score) / max)}
              transform="rotate(-90 90 90)"
              style={{ animation: "grade-ring 1.4s 0.3s ease-out both" }}
            />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: "var(--bi-font-family-brand)", fontSize: "5.5rem", lineHeight: 1, color: "var(--bi-primary-50)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 0 }}>
              <span>{grade.letter}</span>
              {suffix && <span style={{ fontSize: "0.5em", lineHeight: 1 }}>{suffix}</span>}
            </span>
          </div>
        </div>
        </div>
        <div style={{ fontFamily: "var(--bi-font-family-brand)", fontSize: "1.875rem", color: "var(--bi-color-primary-text)" }}>{grade.title}</div>
        <div style={{ fontSize: "1.125rem", color: "var(--bi-color-neutral-text)" }}>
          <strong>{fmtPoints(score)}</strong> av {fmtPoints(max)} poeng
        </div>
        <p style={{ margin: 0, maxWidth: 520, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>{grade.text}</p>
        <div style={{ display: "grid", gap: 6, justifyItems: "center", marginTop: 6 }}>
          <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.8125rem" }}>Poeng per spørsmål</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6 }}>
            {roundPoints.map((points, index) => (
              <span
                key={index}
                title={`Spørsmål ${index + 1}: ${fmtPoints(points)} poeng`}
                style={{ display: "grid", placeItems: "center", minWidth: 34, height: 30, padding: "0 4px", borderRadius: 6, background: chipColor(points), color: points >= 1.5 ? "var(--bi-basic-white)" : "var(--bi-color-neutral-text)", fontWeight: 700, fontSize: "0.9375rem" }}
              >
                {fmtPoints(points)}
              </span>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <Button size="large" variant="filled" onClick={onRestart}>
            <RedoIcon aria-hidden="true" />
            Prøv igjen
          </Button>
        </div>
      </div>
    </div>
  );
}

export function GradePreview({ topTitle }: { topTitle?: string } = {}) {
  const [selected, setSelected] = useState(0);
  const samples = [25, 23.5, 22.5, 22, 20, 18, 17.5, 16, 14.5, 14, 12, 10, 9.5, 8, 6, 3];
  const score = samples[selected];
  const halfPoints = score * 2;
  const roundPoints = Array.from({ length: ROUNDS }, (_, index) => (Math.floor(halfPoints / ROUNDS) + (index < halfPoints % ROUNDS ? 1 : 0)) / 2);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {samples.map((sample, index) => (
          <Button key={sample} size="small" variant={index === selected ? "filled" : "outlined"} onClick={() => setSelected(index)}>
            {gradeFor(sample).letter}
            {gradeSuffix(sample)} ({fmtPoints(sample)})
          </Button>
        ))}
      </div>
      <GradeScreen key={selected} score={score} roundPoints={roundPoints} topTitle={topTitle} onRestart={() => setSelected((selected + 1) % samples.length)} />
    </div>
  );
}

export const optionStyle = (state: "idle" | "main" | "extra" | "bad" | "dim", selected: boolean) => {
  const palette =
    state === "main" || state === "extra"
      ? { border: "var(--bi-primary-50)", text: "var(--bi-primary-90)" }
      : state === "bad"
        ? { border: "var(--bi-alert-60)", text: "var(--bi-alert-85)" }
        : null;
  return {
    padding: "6px 14px",
    display: "flex",
    alignItems: "center",
    minHeight: 40,
    borderRadius: "var(--bi-radius-large)",
    border: selected ? `2px solid ${palette?.border ?? "var(--bi-color-primary-stroke-accent)"}` : `1px solid ${palette?.border ?? "var(--bi-color-primary-stroke)"}`,
    background:
      state === "main" || state === "extra"
        ? "var(--bi-primary-0)"
        : state === "bad"
          ? "var(--bi-alert-0)"
          : "var(--bi-color-neutral-surface-subtle)",
    color: palette?.text ?? (state === "dim" ? "var(--bi-neutral-40)" : "var(--bi-color-neutral-text)"),
    opacity: state === "dim" ? 0.7 : 1,
    cursor: state === "dim" ? "default" : "pointer",
    transition: "background 150ms ease, border-color 150ms ease, color 150ms ease, opacity 150ms ease",
    font: "inherit",
    fontSize: "1.125rem",
    textAlign: "left" as const,
  };
};

const tagStyle = { marginLeft: 12, padding: "2px 8px", border: "1px solid var(--bi-primary-50)", borderRadius: 4, background: "var(--bi-basic-white)", color: "var(--bi-primary-90)", fontSize: "0.8125rem", fontWeight: 500, lineHeight: 1.3 } as const;
const mainTag = (label: string) => <span style={tagStyle}>{label}</span>;

function SearchTest() {
  const [order, setOrder] = useState(() => shuffleIndexes(rows.length));
  const [position, setPosition] = useState(0);
  const [picks, setPicks] = useState<Record<number, { area?: string; sub?: string }>>({});
  const [finished, setFinished] = useState(false);
  const [slide, setSlide] = useState<"idle" | "out-next" | "out-prev" | "in-next" | "in-prev">("idle");
  const normalizeTitle = (text: string) => text.replace(/\u00ad|\(-\)/g, "");

  const rowIndex = order[position];
  const row = rows[rowIndex];
  const title = normalizeTitle(row[2]);
  const sameName = rows.filter((candidate) => normalizeTitle(candidate[2]) === title);
  const entries = [...new Set(sameName.flatMap((candidate) => candidate[6].split("; ")))];
  const mainEntries = new Set(sameName.map((candidate) => candidate[6].split("; ")[0]));
  const previous = [...new Set(sameName.flatMap((candidate) => candidate[4].split("; ").filter((p) => p !== "–")))];
  const pick = picks[rowIndex] ?? {};
  const areaOptions = [...overlapOrder].sort((x, y) => x.localeCompare(y, "nb"));
  const subOptions = pick.area ? [...(beforeAfter.subs.get(pick.area)?.keys() ?? [])].sort((x, y) => x.localeCompare(y, "nb")) : [];
  const kindOf = (entry: string) => (mainEntries.has(entry) ? "main" : entries.includes(entry) ? "extra" : "none");
  const areaKind = (area: string) => (sameName.some((candidate) => candidate[0] === area) ? "main" : entries.some((entry) => entryArea(entry) === area) ? "extra" : "none");

  // Fagområdet gir 1 poeng (1,5 for hovedfagområdet), riktig underkategori gir 1 poeng. Feil valg gir 0 poeng.
  // Et feil fagområde avslutter spørsmålet uten at man må velge underkategori.
  const isAnswered = (index: number, value?: { area?: string; sub?: string }) => {
    if (!value?.area) return false;
    if (value.sub) return true;
    const name = normalizeTitle(rows[index][2]);
    const set = rows.filter((other) => normalizeTitle(other[2]) === name).flatMap((other) => other[6].split("; "));
    return !set.some((entry) => entryArea(entry) === value.area);
  };
  const partsFor = (index: number, value?: { area?: string; sub?: string }) => {
    if (!value || !isAnswered(index, value)) return { area: 0, sub: 0 };
    const name = normalizeTitle(rows[index][2]);
    const same = rows.filter((other) => normalizeTitle(other[2]) === name);
    const set = same.flatMap((other) => other[6].split("; "));
    const key = `${value.area} › ${value.sub}`;
    const areaRight = set.some((entry) => entryArea(entry) === value.area);
    const subRight = set.includes(key);
    const mainArea = same.some((other) => other[0] === value.area);
    return { area: !areaRight ? 0 : mainArea ? 1.5 : 1, sub: subRight ? 1 : 0 };
  };
  const pointsFor = (index: number, value?: { area?: string; sub?: string }): number => {
    const parts = partsFor(index, value);
    return parts.area + parts.sub;
  };
  const rounds = order.slice(0, ROUNDS);
  const roundPoints = rounds.map((index) => pointsFor(index, picks[index]));
  const score = roundPoints.reduce((sum, points) => sum + points, 0);

  const pointDots = (points: number) => {
    if (points === 0) return null;
    const wholeCount = Math.floor(Math.abs(points));
    const hasHalf = Math.abs(points) % 1 !== 0;
    const circle = (index: number, half: boolean) => {
      const size = half ? 16 : 24;
      return (
        <span key={index} className="st-pop" style={{ display: "grid", placeItems: "center", width: size, height: size, borderRadius: "50%", background: points > 0 ? "var(--bi-primary-50)" : "var(--bi-alert-60)", color: "var(--bi-basic-white)", fontSize: half ? 13 : 20, animationDelay: `${index * 60}ms` }}>
          {points > 0 ? <CheckThickIcon aria-hidden="true" /> : <CrossThickIcon aria-hidden="true" />}
        </span>
      );
    };
    return (
      <span aria-label={points > 0 ? `${fmtPoints(points)} poeng` : "Feil, 0 poeng"} style={{ display: "inline-flex", alignItems: "center", gap: 4, marginLeft: "auto", paddingLeft: 12 }}>
        {Array.from({ length: wholeCount }, (_, index) => circle(index, false))}
        {hasHalf && circle(wholeCount, true)}
      </span>
    );
  };
  const navigate = (target: number) => {
    if (slide !== "idle" || target === position || target < 0 || target > ROUNDS - 1) return;
    const forward = target > position;
    setSlide(forward ? "out-next" : "out-prev");
    window.setTimeout(() => {
      setPosition(target);
      setSlide(forward ? "in-next" : "in-prev");
      window.setTimeout(() => setSlide("idle"), 220);
    }, 150);
  };
  const nextRandom = () => navigate(position + 1);
  const restart = () => {
    setOrder(shuffleIndexes(rows.length));
    setPosition(0);
    setPicks({});
    setFinished(false);
  };
  const done = isAnswered(rowIndex, pick);
  const lastRound = position === ROUNDS - 1;
  const answeredCount = rounds.filter((index) => isAnswered(index, picks[index])).length;

  if (finished) return <GradeScreen score={score} roundPoints={roundPoints} onRestart={restart} />;

  return (
    <div style={{ display: "flex", flexDirection: "column", background: "var(--bi-color-primary-background)", borderRadius: "var(--bi-radius-xl)", padding: 28, overflow: "clip" }}>
      <style>{`
        @keyframes st-open { from { max-height: 0; opacity: 0; } to { max-height: 1000px; opacity: 1; } }
        @keyframes st-sub-in { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes st-pop { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }
        @keyframes st-fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes st-out-next { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-80px); } }
        @keyframes st-out-prev { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(80px); } }
        @keyframes st-in-next { from { opacity: 0; transform: translateX(80px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes st-in-prev { from { opacity: 0; transform: translateX(-80px); } to { opacity: 1; transform: translateX(0); } }
        .st-out-next { animation: st-out-next 150ms ease-in both; }
        .st-out-prev { animation: st-out-prev 150ms ease-in both; }
        .st-in-next { animation: st-in-next 220ms ease-out both; }
        .st-in-prev { animation: st-in-prev 220ms ease-out both; }
        .st-subs { animation: st-open 260ms ease-out both; }
        .st-sub { animation: st-sub-in 200ms ease-out both; }
        .st-pop { animation: st-pop 260ms cubic-bezier(0.2, 0.9, 0.3, 1.3) both; }
        .st-fade { animation: st-fade 240ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .st-subs, .st-sub, .st-pop, .st-fade, .st-out-next, .st-out-prev, .st-in-next, .st-in-prev { animation: none; } }
      `}</style>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 12 }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", color: "var(--bi-neutral-95)", fontSize: "1.5rem", fontWeight: 500 }}>
            <strong style={{ fontSize: "3.5rem", lineHeight: 1, fontWeight: 700, color: "var(--bi-primary-50)" }}>{fmtPoints(score)}</strong>
            <span>/{fmtPoints(answeredCount * POINTS_PER_ROUND)} poeng</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--bi-scale-3x)" }}>
          <span style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "1.25rem" }}>
            Spørsmål {position + 1} / {ROUNDS}
          </span>
          <Button icon size="large" variant="outlined" aria-label="Forrige spørsmål" disabled={position === 0} onClick={() => navigate(position - 1)} style={roundButtonStyle(position === 0)}>
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button
            icon
            size="large"
            variant="outlined"
            aria-label={lastRound ? "Se karakteren din" : "Neste spørsmål"}
            disabled={!done}
            onClick={lastRound ? () => setFinished(true) : nextRandom}
            style={roundButtonStyle(!done)}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div style={{ display: "grid", gap: 6, marginBottom: 20 }}>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={ROUNDS * POINTS_PER_ROUND}
          aria-valuenow={Math.max(0, score)}
          aria-label={`${fmtPoints(score)} poeng av ${fmtPoints(answeredCount * POINTS_PER_ROUND)} mulige så langt, maks ${fmtPoints(ROUNDS * POINTS_PER_ROUND)}`}
          style={{ position: "relative", height: 12, borderRadius: 6, background: "var(--bi-color-primary-stroke-subtle)", overflow: "hidden" }}
        >
          <div style={{ position: "absolute", inset: 0, width: `${((answeredCount * POINTS_PER_ROUND) / (ROUNDS * POINTS_PER_ROUND)) * 100}%`, borderRadius: 6, background: "var(--bi-primary-10)", transition: "width 200ms ease" }} />
          <div style={{ position: "absolute", inset: 0, width: `${(Math.max(0, score) / (ROUNDS * POINTS_PER_ROUND)) * 100}%`, borderRadius: 6, background: "var(--bi-primary-50)", transition: "width 200ms ease" }} />
        </div>
      </div>
      <div className={slide === "idle" ? undefined : `st-${slide}`} style={{ pointerEvents: slide === "idle" ? undefined : "none" }}>
      <div style={{ fontWeight: 700, fontSize: "1.375rem", marginBottom: 16 }}>Hvor finner du «{title}»?</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 32, alignItems: "start", marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Velg fagområde og underkategori</div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 4 }}>
            {areaOptions.map((area) => {
              const chosen = pick.area === area;
              const kind = areaKind(area);
              const kindState = kind === "main" ? "main" : kind === "extra" ? "extra" : "bad";
              const state = chosen ? kindState : done ? (kind === "none" ? "dim" : kindState) : pick.area ? "dim" : "idle";
              const expanded = chosen && kind !== "none";
              return (
                <div key={area} style={{ display: "grid", gap: 6, margin: expanded ? "10px 0 16px" : undefined }}>
                  <button
                    type="button"
                    disabled={Boolean(pick.area)}
                    aria-expanded={chosen}
                    onClick={() => setPicks((current) => ({ ...current, [rowIndex]: { area } }))}
                    style={{ ...optionStyle(state, chosen), fontSize: "1rem" }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                      <AreaIcon area={area} height="0.95em" />
                      <span style={{ display: "inline-flex", alignItems: "center" }}>
                        {area}
                        {state === "main" && mainTag("Hovedfagområde")}
                      </span>
                    </span>
                    {chosen && pointDots(kind === "none" ? -1 : kind === "main" ? 1.5 : 1)}
                    <span style={{ marginLeft: chosen ? 12 : "auto", display: "flex", transform: expanded ? "rotate(90deg)" : undefined, transition: "transform 100ms ease" }}>
                      <ChevronRightIcon aria-hidden="true" />
                    </span>
                  </button>
                  {expanded && (
                    <div className="st-subs" style={{ display: "grid", gap: 4, marginLeft: 20, marginTop: -6, paddingTop: 6, overflow: "hidden" }}>
                      {subOptions.map((sub, subIndex) => {
                        const subChosen = pick.sub === sub;
                        const subKind = kindOf(`${area} › ${sub}`);
                        const subKindState = subKind === "main" ? "main" : subKind === "extra" ? "extra" : "bad";
                        const subState = subChosen ? subKindState : done ? (subKind === "none" ? "dim" : subKindState) : "idle";
                        const treeLine = "2px solid var(--bi-color-primary-stroke)";
                        return (
                          <div key={sub} className="st-sub" style={{ position: "relative", paddingLeft: 20, animationDelay: `${subIndex * 25}ms` }}>
                            {subIndex < subOptions.length - 1 ? (
                              <>
                                <span aria-hidden style={{ position: "absolute", left: 0, top: -4, bottom: 0, borderLeft: treeLine }} />
                                <span aria-hidden style={{ position: "absolute", left: 0, top: "calc(50% - 1px)", width: 20, borderTop: treeLine }} />
                              </>
                            ) : (
                              <span aria-hidden style={{ position: "absolute", left: 0, top: -4, width: 20, height: "calc(50% + 4px)", borderLeft: treeLine, borderBottom: treeLine, borderBottomLeftRadius: 8, boxSizing: "border-box" }} />
                            )}
                            <button
                              type="button"
                              disabled={done}
                              onClick={() => setPicks((current) => ({ ...current, [rowIndex]: { ...current[rowIndex], sub } }))}
                              style={{ ...optionStyle(subState, subChosen), fontSize: "0.9375rem", width: "100%", boxSizing: "border-box" }}
                            >
                              <span style={{ display: "inline-flex", alignItems: "center" }}>{sub}</span>
                              {subChosen && pointDots(subKind === "none" ? -1 : 1)}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div>
          {done ? (
            <div className="st-fade" style={{ display: "grid", gap: 16 }}>
              <Button size="large" variant="filled" style={{ width: "100%" }} onClick={lastRound ? () => setFinished(true) : nextRandom}>
                {lastRound ? "Se karakteren din" : "Neste spørsmål"}
              </Button>
              <div style={{ display: "grid", gap: 8, marginTop: 20 }}>
                <div style={{ fontWeight: 700, fontSize: "1.25rem", color: "var(--bi-color-neutral-text)" }}>Kontekst</div>
              <div style={{ display: "grid", gap: 20, padding: 20, background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: "var(--bi-radius-large)" }}>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)", marginBottom: 8 }}>BI.no i dag</div>
                  {previous.length === 0 ? (
                    <p style={{ margin: 0, color: "var(--bi-color-neutral-text)" }}>Har ikke et fagområde</p>
                  ) : (
                    <>
                      <div style={{ display: "grid", gap: 4, marginBottom: 8 }}>
                        {previous.map((name) => {
                          const removed = oldAreaCatalog[name]?.kind === "removed";
                          return (
                            <div key={name} style={{ ...optionStyle("idle", false), fontSize: "1rem", cursor: "default", textDecoration: removed ? "line-through" : undefined }}>
                              {shortOldName(name)}
                            </div>
                          );
                        })}
                      </div>
                      <p style={{ margin: 0, color: "var(--bi-color-neutral-text)", fontSize: "0.875rem" }}>
                        {previous.length === 1 ? "Lå i ett fagområde, uten underkategori." : `Lå i ${previous.length} fagområder uten prioritet og uten underkategori.`}
                      </p>
                    </>
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--bi-color-primary-text-accent)", marginBottom: 8 }}>Nytt forslag</div>
                  <div style={{ display: "grid", gap: 14 }}>
                    {row[6].split("; ").map((entry, index) => {
                      const placementState = index === 0 ? "main" : "extra";
                      return (
                        <div key={entry} style={{ display: "grid", gap: 4 }}>
                          <div style={{ ...optionStyle(placementState, false), fontSize: "1rem", cursor: "default" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                              <AreaIcon area={entryArea(entry)} height="0.95em" />
                              {entryArea(entry)}
                              {index === 0 && mainTag("Hovedfagområde")}
                            </span>
                          </div>
                          <div style={{ position: "relative", marginLeft: 20, paddingLeft: 20 }}>
                            <span aria-hidden style={{ position: "absolute", left: 0, top: -4, width: 20, height: "calc(50% + 4px)", borderLeft: "2px solid var(--bi-color-primary-stroke)", borderBottom: "2px solid var(--bi-color-primary-stroke)", borderBottomLeftRadius: 8, boxSizing: "border-box" }} />
                            <div style={{ ...optionStyle(placementState, false), fontSize: "0.9375rem", cursor: "default" }}>{entrySub(entry)}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {row[9] !== "–" && (
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)", marginBottom: 8 }}>Bransje</div>
                    <div style={{ ...optionStyle("idle", false), fontSize: "1rem", cursor: "default" }}>{row[9]}</div>
                  </div>
                )}
                <div style={{ background: "var(--bi-color-primary-background)", borderRadius: "var(--bi-radius-large)", padding: 12, fontSize: "0.875rem", color: "var(--bi-color-neutral-text)", display: "grid", gap: 10 }}>
                  <div style={{ fontWeight: 700 }}>Hvorfor ligger det her?</div>
                  {row[6].split("; ").map((entry, index) => {
                    const reason = migratedReasons[`${row[2]}|${entry}`];
                    if (!reason) return null;
                    return (
                      <div key={entry} style={{ display: "grid", gap: 3, paddingTop: index === 0 ? 0 : 8, borderTop: index === 0 ? undefined : "1px solid var(--bi-color-primary-stroke-subtle)" }}>
                        <div style={{ fontWeight: 600 }}>
                          {entryArea(entry)} › {entrySub(entry)}
                          <span style={{ marginLeft: 8, fontWeight: 400, color: "var(--bi-color-neutral-text-secondary)" }}>{index === 0 ? "Hovedfagområde" : "Ekstra fagområde"}</span>
                        </div>
                        <p style={{ margin: 0 }}>{reason}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              </div>
            </div>
          ) : (
            <div style={{ color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem", paddingTop: 4 }}>
              Trykk på et fagområde, så faller underkategoriene ut under det. Når du har valgt underkategori, vises forklaringen her.
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}

/** question: spørsmålet øverst, så seksjonen kan brukes både for fagområdene og for strukturen. */
export function Feedback({ question = "Noen studier eller kurs du tenker er plassert feil eller som trenger et ekstra fagområde?" }: { question?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 24,
        padding: 24,
        background: "var(--bi-color-primary-background)",
        borderRadius: "var(--bi-radius-xl)",
        textAlign: "left",
      }}
    >
      <p style={{ margin: 0, flex: "1 1 360px", color: "var(--bi-color-neutral-text)", fontSize: "1.125rem" }}>
        {question}
        <br />
        Gi beskjed til Stian Bordewick (
        <Link data-color="neutral" href="mailto:stian.a.bordewick@bi.no">
          stian.a.bordewick@bi.no
        </Link>
        ) på enten Teams, Slack eller på e-post.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 28, flex: "0 0 auto" }}>
        {(["teams.webp", "slack.png", "outlook.png"] as const).map((file) => (
          <img key={file} src={`${import.meta.env.BASE_URL}logos/${file}`} alt={file.split(".")[0]} height={40} style={{ display: "block", height: 40, width: "auto" }} />
        ))}
      </div>
    </div>
  );
}

/** Begrunnelsene fra fagområdequizen. */
function PlacementReasons({ row }: { row: Row }) {
  const items = row[6]
    .split("; ")
    .map((entry, index) => ({ entry, index, reason: migratedReasons[`${row[2]}|${entry}`] }))
    .filter((item): item is { entry: string; index: number; reason: string } => Boolean(item.reason));
  if (items.length === 0) return <div style={{ color: "var(--bi-color-neutral-text-secondary)" }}>{row[7]}</div>;
  return (
    <ReasonBox>
      {items.map(({ entry, index, reason }) => (
        <div key={entry} style={{ display: "grid", gap: 2, paddingTop: index === 0 ? 0 : 8, borderTop: index === 0 ? undefined : "1px solid var(--bi-color-primary-stroke-subtle)" }}>
          <div style={{ fontWeight: 600 }}>
            {entry.replace(" › ", " › \u200b")}
            <span style={{ marginLeft: 6, fontWeight: 400, whiteSpace: "nowrap", color: "var(--bi-color-neutral-text-secondary)" }}>{index === 0 ? "Hovedfagområde" : "Ekstra fagområde"}</span>
          </div>
          <p style={{ margin: 0 }}>{reason}</p>
        </div>
      ))}
    </ReasonBox>
  );
}

/** Begrunnelse i en tabellcelle. Boksen er like høy som resten av raden og toner ut nederst til «Vis mer» åpner den. Cellen må ha position: relative, og siden må ha stilene for .reason-toggle og .reason-spacer. */
export function ReasonBox({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"collapsed" | "expanding" | "expanded" | "collapsing">("collapsed");
  const [spacerHeight, setSpacerHeight] = useState<number | undefined>(undefined);
  const [canExpand, setCanExpand] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const collapsedHeight = useRef(0);
  const padding = 10;
  const buttonSpace = 28;
  const open = mode === "expanding" || mode === "expanded";

  useEffect(() => {
    if (mode !== "collapsed") return;
    const box = boxRef.current;
    const content = contentRef.current;
    if (!box || !content) return;
    const measure = () => setCanExpand(content.offsetHeight > box.clientHeight - padding * 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, [mode]);

  // Høyden animeres mellom radhøyden (lukket) og innholdets høyde (åpen). Etter animasjonen går boksen tilbake til auto eller til å ligge over cellen.
  const finish = () => {
    setMode((current) => (current === "expanding" ? "expanded" : current === "collapsing" ? "collapsed" : current));
    setSpacerHeight((current) => (mode === "collapsing" ? undefined : current));
  };
  const toggle = () => {
    const box = boxRef.current;
    const content = contentRef.current;
    if (!box || !content) return;
    const start = box.offsetHeight;
    const nextFrame = (callback: () => void) => requestAnimationFrame(() => requestAnimationFrame(callback));
    setSpacerHeight(start);
    if (!open) {
      collapsedHeight.current = start;
      setMode("expanding");
      nextFrame(() => setSpacerHeight(content.offsetHeight + padding * 2 + buttonSpace));
    } else {
      setMode("collapsing");
      nextFrame(() => setSpacerHeight(collapsedHeight.current));
    }
    window.setTimeout(() => {
      setMode((current) => (current === "expanding" ? "expanded" : current === "collapsing" ? "collapsed" : current));
      setSpacerHeight((current) => (open ? undefined : current));
    }, 450);
  };

  const collapsed = mode === "collapsed";
  return (
    <>
      {/* Boksen ligger alltid over cellen, så bredden er den samme hele tiden. Det er avstandsstykket som vokser og skyver raden ned. */}
      <div aria-hidden="true" className="reason-spacer" onTransitionEnd={(event) => event.propertyName === "height" && finish()} style={{ minHeight: 76, minWidth: 180, height: spacerHeight }} />
      <div
        ref={boxRef}
        style={{
          background: "var(--bi-color-primary-background)",
          borderRadius: "var(--bi-radius-large)",
          padding,
          color: "var(--bi-color-neutral-text)",
          overflow: "hidden",
          boxSizing: "border-box",
          position: "absolute",
          inset: "8px 12px",
        }}
      >
        <div ref={contentRef} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 8, overflowWrap: "anywhere" }}>
          {children}
        </div>
        {canExpand && (
          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, background: "linear-gradient(to bottom, transparent, var(--bi-color-primary-background) 75%)", pointerEvents: "none", opacity: collapsed ? 1 : 0, transition: "opacity 0.25s ease" }} />
        )}
        {canExpand && (
          <div style={{ position: "absolute", left: padding, bottom: 6 }}>
            <Button className="reason-toggle" size="small" variant="text" aria-expanded={open} onClick={toggle} style={{ fontSize: "0.8125rem", minHeight: 0 }}>
              {open ? "Vis mindre" : "Vis mer"}
              <ChevronDownIcon aria-hidden="true" style={{ width: "1.5em", height: "1.5em", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }} />
            </Button>
          </div>
        )}
        {!collapsed && <div aria-hidden="true" style={{ height: buttonSpace }} />}
      </div>
    </>
  );
}

export type FilterOption = { value: string; label: string; group?: string };

/** Egen nedtrekksliste som åpner rett under knappen, siden nettleserens innebygde liste kan bli feil plassert og skalert. */
export function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: FilterOption[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);
  return (
    <div className="bi-field" data-fullwidth="true">
      <label className="bi-label" data-weight="semibold" id={`${id}-label`}>
        {label}
      </label>
      <button
        type="button"
        className="bi-input"
        aria-labelledby={`${id}-label`}
        aria-haspopup="true"
        aria-controls={`${id}-list`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        style={{
          cursor: "pointer",
          textAlign: "left",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          paddingRight: "2em",
          backgroundImage: "var(--_bic-input-select-chevron)",
          backgroundPosition: "calc(100% - .5em)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "1.5em",
        }}
      >
        {selected?.label}
      </button>
      <Dropdown
        id={`${id}-list`}
        placement="bottom-start"
        padding={4}
        open={open}
        onOpenChange={setOpen}
        style={{ margin: 0, maxWidth: 360, maxHeight: "min(360px, 60vh)", overflowY: "auto", "--bic-dropdown-item-size": "2.25rem", "--bic-dropdown-item-padding": "6px 12px" } as React.CSSProperties}
      >
        <DropdownList>
          {options.map((option, index) => (
            <Fragment key={option.value}>
              {option.group && option.group !== options[index - 1]?.group && (
                <li role="presentation" style={{ padding: "8px 12px 2px", fontSize: "0.75rem", fontWeight: 700, color: "var(--bi-color-neutral-text-secondary)" }}>
                  {option.group}
                </li>
              )}
              <DropdownItem>
                <DropdownButton
                  aria-current={option.value === value ? "true" : undefined}
                  style={{ height: "auto", whiteSpace: "normal", textAlign: "left", fontWeight: option.value === value ? 700 : undefined, background: option.value === value ? "var(--bi-primary-5)" : undefined }}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  {option.label}
                </DropdownButton>
              </DropdownItem>
            </Fragment>
          ))}
        </DropdownList>
      </Dropdown>
    </div>
  );
}

function FagomraderPage() {
  const [query, setQuery] = useState("");
  const [showGrades, setShowGrades] = useState(false);
  const [areaFilter, setAreaFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [previousFilter, setPreviousFilter] = useState("");
  const [subcategoryFilter, setSubcategoryFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const areas = [...new Set(rows.map(([area]) => area))].sort((a, b) => a.localeCompare(b, "nb"));
  const normalize = (text: string) => text.replace(/\u00ad|\(-\)/g, "").toLowerCase();
  const levelOrder = ["Bachelor", "Master", "Bachelorkurs", "Masterkurs"];
  const levels = [...new Set(rows.map((row) => row[3]))].sort((a, b) => {
    const ia = levelOrder.indexOf(a);
    const ib = levelOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b, "nb");
  });
  const matchesQuery = (row: Row) =>
    normalize(row[2]).includes(normalize(query.trim())) &&
    (!areaFilter || row[0] === areaFilter) &&
    (!statusFilter || row[1].includes(statusFilter as Status)) &&
    (!levelFilter || row[3] === levelFilter) &&
    (!previousFilter || row[4].split("; ").includes(previousFilter)) &&
    (!subcategoryFilter || row[6].split("; ").includes(subcategoryFilter)) &&
    (!industryFilter || row[9] === industryFilter);
  const activeFilterCount = [areaFilter, statusFilter, levelFilter, previousFilter, subcategoryFilter, industryFilter].filter(Boolean).length;
  const industries = [...new Set(rows.map((row) => row[9]).filter((industry) => industry !== "–"))].sort((a, b) => a.localeCompare(b, "nb"));
  const subcategoryGroups = areas.map((area) => ({
    area,
    subcategories: [
      ...new Set(
        rows.flatMap((row) => row[6].split("; ").filter((entry) => entry.startsWith(`${area} › `))),
      ),
    ].sort((a, b) => a.localeCompare(b, "nb")),
  }));
  const previousAreas = [...new Set(rows.flatMap((row) => row[4].split("; ")))].sort((a, b) => {
    if (a === "–") return 1;
    if (b === "–") return -1;
    return a.localeCompare(b, "nb");
  });
  const filtersActive = Boolean(query.trim() || activeFilterCount);
  const matchCount = rows.filter(matchesQuery).length;

  return (
    <>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
      <SummaryToc />
      <div style={{ flex: 1, minWidth: 0 }}>
      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, margin: "0 0 12px" }}>
          <h2 id="soketest" style={{ scrollMarginTop: 16, margin: 0, fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Fagområdequiz</h2>
          <style>{`
            .bi-button.grade-toggle { --bic-button-size: 0; --bic-button-padding-block: 0.125rem; --bic-button-padding-inline: 0.75rem; }
          `}</style>
          <Button className="grade-toggle" size="medium" variant="text" aria-haspopup="dialog" onClick={() => setShowGrades(true)}>
            Vis oversikt over karakterer
          </Button>
        </div>
        <SearchTest />
        <Dialog open={showGrades} onClose={() => setShowGrades(false)} style={{ width: "min(1100px, 92vw)", maxWidth: "92vw", background: "var(--bi-basic-white)" }}>
          <DialogHeader>Oversikt over karakterer</DialogHeader>
          <DialogContent>
            <GradePreview />
          </DialogContent>
          <DialogCloseButton aria-label="Lukk" onClick={() => setShowGrades(false)} />
        </Dialog>
      </section>

      <section style={{ margin: "48px 0 0" }}>
        <h2 id="tilbakemelding" style={{ scrollMarginTop: 16, margin: "0 0 12px", fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Tilbakemelding</h2>
        <Feedback />
      </section>

      <section style={{ margin: "48px 0 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, margin: "0 0 8px" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Innsikt</h2>
          <InsightPresentation />
        </div>

        <div style={summaryBox}>
        <Carousel
          deck={{ id: "utfordringer", title: "Utfordringer" }}
          heading={<h3 id="utfordringer" style={{ ...summaryPartHeading, margin: 0 }}>Utfordringer</h3>}
          slides={[
            { title: "Store og ujevne grupper", content: <ChallengesStructureSlide only={1} /> },
            { title: "Mange mangler fagområde", content: <ChallengesStructureSlide only={2} /> },
            { title: "Ingen underkategorier", content: <ChallengesStructureSlide only={3} /> },
            { title: "Fagområder som ikke er fag", content: <ChallengesContentSlide only={4} /> },
            { title: "Navn som er uklare eller gjemmer innhold", content: <ChallengesContentSlide only={5} /> },
            { title: "Fagområder som overlapper", content: <ChallengesContentSlide only={6} /> },
            { title: "Ingen hovedplassering", content: <ChallengesPlacementSlide only={7} /> },
            { title: "Ingen hovedplassering -> Gjentagende lister", content: <RepeatedListsSlide /> },
            { title: "Interne regler", content: <ChallengesPlacementSlide only={8} /> },
            { title: "Manuelle fagområder og kategorier", content: <ChallengesPlacementSlide only={9} /> },
            { title: "Lite synlig i søk", content: <ChallengesPlacementSlide only={10} /> },
          ]}
        />
        </div>

        <div style={summaryBox}>
        <Carousel
          deck={{ id: "hva-gjores", title: "Hva bør gjøres?" }}
          heading={<h3 id="hva-gjores" style={{ ...summaryPartHeading, margin: 0 }}>Hva bør gjøres?</h3>}
          slides={[
            { title: "Færre og tydeligere fagområder", content: <StepsSlide only={1} /> },
            { title: "Ett hovedfagområde for alle", content: <StepsSlide only={2} /> },
            { title: "Fagområder lagt til, fjernet eller flyttet", content: <StepsSlide only={3} /> },
            { title: "Underkategorier i alle fagområder", content: <StepsSlide only={4} /> },
            { title: "Én underkategori per fagområde", content: <StepsSlide only={5} /> },
          ]}
        />
        </div>

        <div style={summaryBox}>
        <WhyBetter />
        </div>

        <div style={summaryBox}>
        <Carousel
          deck={{ id: "oversikt-endringer", title: "Hvordan ser dette ut?" }}
          heading={<h3 id="oversikt-endringer" style={{ ...summaryPartHeading, margin: 0 }}>Hvordan ser dette ut?</h3>}
          slides={[
            {
              title: "Oversikt over fagområder og underkategorier",
              content: <AreaOverviewSlide />,
            },
            {
              title: "Fordeling av fagområder",
              content: <DistributionSlide level="areas" />,
            },
            {
              title: "Fordeling av underkategorier",
              content: <DistributionSlide level="subs" />,
            },
            {
              title: "Fordeling per bransje",
              content: <IndustryDistribution />,
            },
            {
              title: "Fordeling per nivå: fagområder",
              content: <LevelDistribution />,
            },
            {
              title: "Migrering av fagområder",
              content: <BeforeAfterSankey />,
            },
            {
              title: "Migrering til underkategorier",
              content: <SubcategoryMigrationSankey />,
            },
            {
              title: "Skisse: Deltidskurs på masternivå",
              content: (
                <SketchSlide
                  src={sketchMasterImage}
                  width={3400}
                  height={3694}
                  alt="Skisse av siden Deltidskurs på masternivå"
                  text="Slik kan «Deltidskurs på masternivå» se ut med det nye forslaget. Kursene er gruppert etter hovedfagområde og står bare i én liste, i stedet for å gjentas i hvert fagområde de lå i."
                />
              ),
            },
            {
              title: "Skisse: Fagområdeside for Finans, økonomi og regnskap",
              content: (
                <SketchSlide
                  src={sketchFinansImage}
                  width={3400}
                  height={3678}
                  alt="Skisse av fagområdesiden for Finans, økonomi og regnskap"
                  text="Slik kan fagområdesiden for Finans, økonomi og regnskap se ut. Kursene er gruppert etter underkategoriene i forslaget, og både kurs med Finans som hovedfagområde og kurs med det som ekstra fagområde vises."
                />
              ),
            },
          ]}
        />
        </div>
      </section>

      <div style={{ margin: "48px 0 0" }}>
      <h1 style={{ margin: "0 0 4px", fontFamily: "var(--bi-font-family-brand)", color: "var(--bi-color-primary-text)" }}>Forslag til nye fagområder</h1>
      <p style={{ margin: "0 0 24px" }}>
        {rows.length} studier og kurs fordelt på {areas.length} fagområder. Alle har fått ett hovedfagområde, og{" "}
        {rows.filter((row) => row[6]).length === rows.length ? "alle" : rows.filter((row) => row[6]).length} har en underkategori.{" "}
        {rows.filter((row) => row[5] !== "–").length} av dem har i tillegg ett eller flere ekstra fagområder, med egen underkategori, og
        kan dermed finnes i flere enn ett fagområde.
      </p>

      <div style={{ margin: "0 0 16px" }}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <Search
              fullwidth
              placeholder="Søk etter studie eller kurs"
              aria-label="Søk etter studie eller kurs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onReset={() => setQuery("")}
            />
          </div>
        </div>
        {filtersActive && (
          <p style={{ margin: "8px 0 0", color: "var(--bi-color-neutral-text-secondary)" }}>
            {matchCount === 0 ? "Ingen treff." : `Viser ${matchCount} av ${rows.length} studier og kurs.`}
          </p>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", alignItems: "end", gap: 16, margin: "0 0 16px" }}>
        <FilterSelect label="Nivå" value={levelFilter} onChange={setLevelFilter} options={[{ value: "", label: "Alle" }, ...levels.map((level) => ({ value: level, label: level }))]} />
        <FilterSelect label="Bransje" value={industryFilter} onChange={setIndustryFilter} options={[{ value: "", label: "Alle" }, ...industries.map((industry) => ({ value: industry, label: industry }))]} />
        <FilterSelect
          label="Tidligere fagområde"
          value={previousFilter}
          onChange={setPreviousFilter}
          options={[{ value: "", label: "Alle" }, ...previousAreas.map((previous) => ({ value: previous, label: previous === "–" ? "Manglet fagområde" : previous }))]}
        />
        <FilterSelect label="Fagområde" value={areaFilter} onChange={setAreaFilter} options={[{ value: "", label: "Alle" }, ...areas.map((area) => ({ value: area, label: area }))]} />
        <FilterSelect
          label="Underkategori"
          value={subcategoryFilter}
          onChange={setSubcategoryFilter}
          options={[
            { value: "", label: "Alle" },
            ...subcategoryGroups.flatMap(({ area, subcategories }) => subcategories.map((entry) => ({ value: entry, label: entry.slice(area.length + 3), group: area }))),
          ]}
        />
        <FilterSelect label="Status" value={statusFilter} onChange={setStatusFilter} options={[{ value: "", label: "Alle" }, ...statusOrder.map((status) => ({ value: status, label: statusLabel(status) }))]} />
      </div>

      <style>{`.bi-button.reason-toggle { --bic-button-size: 0; --bic-button-padding-block: 0.125rem; --bic-button-padding-inline: 0.25rem; } .reason-toggle[aria-expanded="true"]:not(:focus-visible) { box-shadow: none; }
        .reason-spacer { transition: height 0.35s ease; }
        @media (prefers-reduced-motion: reduce) { .reason-spacer, .reason-spacer * { transition: none !important; } }
`}</style>
      <div style={{ width: "100%" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={headCell}>Studie/kurs</th>
            <th style={headCell}>Tidligere fagområder</th>
            <th style={headCell}>Fagområde</th>
            <th style={{ ...headCell, width: 136 }}>Status</th>
            <th style={headCell}>Begrunnelse</th>
          </tr>
        </thead>
        {areas.map((area) => {
          const areaRows = rows
            .filter(([a]) => a === area)
            .sort((a, b) => statusOrder.indexOf(a[1][0]) - statusOrder.indexOf(b[1][0]));
          const visibleRows = areaRows.filter(matchesQuery);
          if (visibleRows.length === 0) return null;
          return (
            <tbody key={area}>
              <tr>
                <td colSpan={5} style={{ padding: "28px 12px 12px" }}>
                  <h2 id={areaAnchor(area)} style={{ scrollMarginTop: 16, margin: 0, display: "flex", alignItems: "center", gap: 12, fontFamily: "var(--bi-font-family-brand)", fontSize: "1.5rem", color: "var(--bi-color-primary-text)" }}>
                    <AreaIcon area={area} />
                    {area}
                  </h2>
                </td>
              </tr>
              {visibleRows.map((row, index) => {
                const [, statuses, title, level, previous, , subcategories, , , industry] = row;
                return (
                  <tr key={`${title}-${index}`} style={{ borderBottom: "1px solid var(--bi-color-primary-stroke-subtle)" }}>
                    <td style={cell}>
                      <div style={{ marginBottom: 2, color: "var(--bi-primary-60)", fontSize: "0.8125rem", fontWeight: 700 }}>{level}</div>
                      {title}
                      <SuggestedTitle row={row} />
                      {industry !== "–" && (
                        <div style={{ marginTop: 6 }}>
                          <span
                            style={{
                              display: "inline-block",
                              padding: "1px 8px",
                              borderRadius: 10,
                              background: "var(--bi-color-primary-background)",
                              border: "1px solid var(--bi-color-primary-stroke)",
                              color: "var(--bi-color-neutral-text)",
                              fontSize: "0.8125rem",
                            }}
                          >
                            Bransje: {industry}
                          </span>
                        </div>
                      )}
                    </td>
                    <td style={{ ...cell, position: "relative", paddingRight: 56 }}>
                      {previous}
                      <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" style={{ position: "absolute", right: 18, top: 14 }}>
                        <line x1="0" y1="6" x2="15" y2="6" stroke="#d5dde4" strokeWidth="1.5" />
                        <polyline points="10,1.5 16,6 10,10.5" fill="none" stroke="#d5dde4" strokeWidth="1.5" />
                      </svg>
                    </td>
                    <td style={cell}>
                      {subcategories.split("; ").map((entry, entryIndex) => {
                        const [entryArea, entrySub] = entry.split(" › ");
                        return (
                          <div key={entry} style={{ marginBottom: 8 }}>
                            <AreaWithSubcategory area={entryArea} subcategory={entrySub} muted={entryIndex > 0} wrap />
                          </div>
                        );
                      })}
                    </td>
                    <td style={{ ...cell, width: 136 }}>
                      <div style={{ display: "grid", gap: 4, justifyItems: "start" }}>
                        {statuses.map((status) => (
                          <StatusBadge key={status} status={status} />
                        ))}
                      </div>
                    </td>
                    <td style={{ ...cell, fontSize: "0.8125rem", position: "relative" }}>
                      <PlacementReasons row={row} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          );
        })}
      </table>
      </div>
      </div>
      </div>
      </div>
    </>
  );
}

/** Lastes først når delen åpnes. Den henter selv ting fra denne filen, så en vanlig import ville gitt en sirkel. */
const InformationArchitecturePage = lazy(() => import("./informasjonsarkitektur"));

const pageViews = [
  { id: "fagomrader", label: "Fagområder" },
  { id: "informasjonsarkitektur", label: "Informasjonsarkitektur" },
] as const;
type PageView = (typeof pageViews)[number]["id"];

/** Innholdet står ved siden av innholdsfortegnelsen (200 px + 24 px luft), og menyen midtstilles over innholdet. */
const pageSidePadding = 72;
const tocOffset = 224;

const viewFromUrl = (): PageView => (new URLSearchParams(window.location.search).get("side") === "informasjonsarkitektur" ? "informasjonsarkitektur" : "fagomrader");

/** Toppmeny låst øverst på siden. Valget ligger i adressen (?side=…), og chipen glir mellom valgene. */
function PageSwitch({ view, onChange }: { view: PageView; onChange: (view: PageView) => void }) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [chip, setChip] = useState<{ left: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const measure = () => {
      const tab = tabRefs.current[view];
      if (tab) setChip({ left: tab.offsetLeft, width: tab.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    Object.values(tabRefs.current).forEach((tab) => tab && observer.observe(tab));
    return () => observer.disconnect();
  }, [view]);
  useEffect(() => {
    // Første plassering skal ikke animeres, ellers glir chipen inn fra venstre ved innlasting
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const move = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = pageViews[(index + (event.key === "ArrowRight" ? 1 : -1) + pageViews.length) % pageViews.length];
    onChange(next.id);
    tabRefs.current[next.id]?.focus();
  };
  return (
    <header style={{ background: "var(--bi-basic-white)", borderBottom: "1px solid var(--bi-color-primary-stroke-subtle)" }}>
      <style>{`
        .page-switch-tab:focus-visible { outline: 2px solid var(--bi-color-primary-stroke-accent); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .page-switch-chip { transition: none !important; } }
      `}</style>
      <div style={{ boxSizing: "border-box", height: 64, maxWidth: 1600, margin: "0 auto", padding: `0 ${pageSidePadding}px 0 ${pageSidePadding + tocOffset}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div role="tablist" aria-label="Velg del" style={{ position: "relative", display: "inline-flex", padding: 4, borderRadius: 999, background: "var(--bi-neutral-10)" }}>
          {chip && (
            <span
              aria-hidden="true"
              className="page-switch-chip"
              style={{
                position: "absolute",
                top: 4,
                bottom: 4,
                left: 0,
                width: chip.width,
                transform: `translateX(${chip.left}px)`,
                borderRadius: 999,
                background: "var(--bi-primary-50)",
                transition: animate ? "transform 320ms cubic-bezier(0.4, 0, 0.2, 1), width 320ms cubic-bezier(0.4, 0, 0.2, 1)" : "none",
              }}
            />
          )}
          {pageViews.map(({ id, label }, index) => (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[id] = element;
              }}
              id={`side-${id}`}
              className="page-switch-tab"
              type="button"
              role="tab"
              aria-selected={view === id}
              aria-controls="side-innhold"
              tabIndex={view === id ? 0 : -1}
              onClick={() => onChange(id)}
              onKeyDown={(event) => move(event, index)}
              style={{
                position: "relative",
                padding: "8px 22px",
                border: 0,
                borderRadius: 999,
                background: "transparent",
                color: view === id ? "var(--bi-basic-white)" : "var(--bi-color-neutral-text-secondary)",
                font: "inherit",
                fontSize: "1rem",
                lineHeight: 1.4,
                fontWeight: 700,
                cursor: "pointer",
                transition: "color 200ms ease",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export default function Result() {
  const [view, setView] = useState<PageView>(viewFromUrl);
  const choose = (next: PageView) => {
    if (next === view) return;
    const url = new URL(window.location.href);
    if (next === "fagomrader") url.searchParams.delete("side");
    else url.searchParams.set("side", next);
    url.hash = "";
    window.history.replaceState(null, "", url);
    setView(next);
    window.scrollTo({ top: 0 });
  };
  return (
    <div>
      <PageSwitch view={view} onChange={choose} />
      <div id="side-innhold" role="tabpanel" aria-labelledby={`side-${view}`} style={{ maxWidth: 1600, margin: "0 auto", padding: `24px ${pageSidePadding}px 72px` }}>
        {view === "fagomrader" ? (
          <FagomraderPage />
        ) : (
          <Suspense fallback={null}>
            <InformationArchitecturePage />
          </Suspense>
        )}
      </div>
    </div>
  );
}
