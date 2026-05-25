import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project } from '../types';
import { getStrategiesByOrg } from '../services/planTemplatesData';
import { 
  BookOpen, 
  Map, 
  Layers, 
  FileSpreadsheet, 
  ChevronRight, 
  Printer, 
  Cpu, 
  Globe, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Lightbulb,
  Search,
  CheckCircle,
  FileText
} from 'lucide-react';

export default function ChaiyaphumTemplate() {
  const [activeTab, setActiveTab] = useState<'cover' | 'part1' | 'part2' | 'part3'>('cover');
  const [activePart1Section, setActivePart1Section] = useState<number | null>(null);
  const [projectSearch, setProjectSearch] = useState('');
  
  const [dynProjects, setDynProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const strategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');

  useEffect(() => {
    const fetchProj = async () => {
      try {
        const list = await BackendService.getProjects();
        setDynProjects(list);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProj();
  }, [activeOrg]);

  const part1Aspects = [
    { title: "1.1 ด้านกายภาพ", icon: Map, desc: "สภาพภูมิประเทศทั่วไปของจังหวัดชัยภูมิ ประกอบด้วยป่าไม้ ภูเขา และที่ราบสูง เป็นแหล่งกำเนิดของแม่น้ำแปดสาย รวมถึงแม่น้ำชี มีสภาพภูมิอากาศร้อนชื้น" },
    { title: "1.2 ด้านขอบเขตความรับผิดชอบ", icon: Layers, desc: "ครอบคลุมพื้นที่องค์กรปกครองส่วนท้องถิ่นในเขตจังหวัดชัยภูมิ ทั้งองค์การบริหารส่วนตำบลและเทศบาลต่าง ๆ" },
    { title: "1.3 ด้านประชากร", icon: Users, desc: "ประชากรในจังหวัดชัยภูมิมีวิถีการตั้งถิ่นฐานกระจายตามแหล่งน้ำและการเกษตร มีการบริหารจัดการข้อมูลทะเบียนราษฎร์อย่างเป็นระบบ" },
    { title: "1.4 ด้านการคมนาคมทางบก", icon: TrendingUp, desc: "โครงข่ายถนนเชื่อมโยงระหว่างอำเภอและตำบล ภายใต้การดูแลร่วมกันของกรมทางหลวง ทางหลวงชนบท และ อบจ." },
    { title: "1.5 ด้านการพัฒนาระบบคมนาคมและโลจิสติกส์", icon: Cpu, desc: "การยกระดับโครงสร้างถนนหินคลุก ยางมะตอย และ คสล. เพื่ออำนวยความสะดวกในการขนส่งสินค้าเกษตรอย่างมีประสิทธิภาพ" },
    { title: "1.6 ด้านการคมนาคมทางน้ำ", icon: Globe, desc: "ไม่ได้เป็นเส้นทางสัญจรหลัก แต่ใช้ทางน้ำเพื่อการเกษตรและการชลประทานในพื้นที่ลุ่มน้ำชี" },
    { title: "1.7 ด้านการคมนาคมทางอากาศ", icon: Globe, desc: "เชื่อมโยงกับท่าอากาศยานข้างเคียง เช่น ขอนแก่น นครราชสีมา" },
    { title: "1.8 ด้านการขนส่งสาธารณะ", icon: TrendingUp, desc: "ระบบรถโดยสารประจำทางเชื่อมระหว่างอำเภอสู่ตัวจังหวัดและการเชื่อมต่อส่วนกลาง" },
    { title: "1.9 ด้านการพัฒนาเมืองอัจฉริยะ (Smart City)", icon: Cpu, desc: "การประยุกต์ใช้เทคโนโลยีดิจิทัลและข้อมูลเพื่อขับเคลื่อนบริการสาธารณะอัจฉริยะและการรักษาความปลอดภัย" },
    { title: "1.10 ด้านการสื่อสาร เทคโนโลยีและดิจิทัล", icon: Cpu, desc: "การวางโครงข่ายอินเทอร์เน็ตความเร็วสูง ครอบคลุมศาลาประชาคมและสถานศึกษาเพื่อการเข้าถึงอย่างความเสมอภาค" },
    { title: "1.11 ด้านการศึกษาและการพัฒนาคน", icon: Users, desc: "การก่อสร้างอาคารอเนกประสงค์ จัดหาสิ่งอำนวยความสะดวกและเทคโนโลยีเพื่อยกระดับผลสัมฤทธิ์ทางการศึกษา" },
    { title: "1.12 ด้านอัตลักษณ์ท้องถิ่น", icon: BookOpen, desc: "การรักษามรดกทางวัฒนธรรม เจ้าพ่อพญาแล และสิ่งจำเป็นทางประวัติศาสตร์ของชัยภูมิ" },
    { title: "1.13 ด้านความเชื่อ ศาสนา จารีตประเพณี วัฒนธรรม", icon: BookOpen, desc: "การสืบสานประเพณีแห่เทียนพรรษา งานบุญเดือนหก งานนมัสการพระธาตุสามหมื่น" },
    { title: "1.14 ด้านภูมิปัญญาท้องถิ่น ภาษาถิ่น", icon: BookOpen, desc: "การอนุรักษ์ผ้าไหมมัดหมี่ งานจักสาน และภาษาถิ่นไทเลยไทชัยภูมิ" },
    { title: "1.15 ด้านสาธารณสุข", icon: Users, desc: "การสนับสนุนงานรพ.สต. และบริการดูแลสุขภาพให้กับประชาชนอย่างทั่วถึง" },
    { title: "1.16 ด้านสังคมสงเคราะห์", icon: Users, desc: "การมอบสวัสดิการ การจัดกิจกรรมส่งเสริมอาชีพเพื่อยกระดับคุณภาพชีวิตผู้สูงอายุและผู้ยากไร้" },
    { title: "1.17 ด้านความปลอดภัยในชีวิตและทรัพย์สิน", icon: AlertTriangle, desc: "การจัดระเบียบชุมชน ติดตั้งโครงข่ายกล้องวงจรปิด และไฟกิ่งพลังงานแสงอาทิตย์บนเส้นทางเสี่ยง" },
    { title: "1.18 ด้านยาเสพติด", icon: AlertTriangle, desc: "ส่งเสริมกิจกรรมนันทนาการ กีฬาเยาวชน เพื่อสร้างภูมิคุ้มกันห่างไกลยาเสพติด" },
    { title: "1.19 ด้านการป้องกันและบรรเทาสาธารณภัย", icon: AlertTriangle, desc: "การตรวจความปลอดภัยเครื่องจักรก่อสร้าง จัดเตรียมหน่วยกู้ภัยพร้อมรับมืออุทกภัยและวาตภัย" },
    { title: "1.20 ด้านองค์กรภาคประชาสังคมและกลุ่มต่าง ๆ", icon: Users, desc: "การยกระดับความเข้มแข็งของสภาเด็กและชุมชน ขับเคลื่อนกระบวนการมีส่วนร่วมผ่านกลไกสภาประชาคม" },
    { title: "1.21 ด้านการไฟฟ้าและแสงสว่าง", icon: Cpu, desc: "การติดตั้งระบบไฟส่องสว่าง LED โซล่าเซลล์อัจฉริยะในจุดล่อแหลมเพื่อความปลอดภัยกลางคืน" },
    { title: "1.22 ด้านการบริหารจัดการบ่อบำบัดน้ำเสีย", icon: Layers, desc: "การกำกับระบายนำเสียชุมชนและการบำบัดน้ำเสียก่อนปล่อยลงสู่แหล่งธรรมชาติตามมาตรฐานเทศบาลป่าชุมชน" },
    { title: "1.23 ด้านการบริหารจัดการขยะ", icon: Layers, desc: "การบริหารจัดการขยะชุมชนอย่างเป็นมิตรต่อสิ่งแวดล้อม ขยะแก้ว พลาสติก คัดแยกขยะตั้งแต่ต้นทาง" },
    { title: "1.24 ตลาด / โรงฆ่าสัตว์", icon: Layers, desc: "การยกระดับตลาดสด อบจ. และสุขอนามัยในโรงฆ่าสัตว์ท้องถิ่น" },
    { title: "1.25 ด้านแหล่งน้ำ การประปา และการจัดการน้ำ", icon: Layers, desc: "ขุดลอกลำห้วยตื้นเขินและสระน้ำเก่าน้ำร้าง เพื่อป้องกันภัยแล้งและเพิ่มขีดความสามารถการกักเก็บน้ำอุปโภคบริโภค" },
    { title: "1.26 ด้านทรัพยากรธรรมชาติและสิ่งแวดล้อม", icon: Globe, desc: "การจัดสรรพื้นที่สีเขียวและการทำเกษตรอินทรีย์ ปลูกต้นไม้เพื่อฟื้นฟูลมหายใจโลก" },
    { title: "1.27 ด้านป่าชุมชน", icon: Globe, desc: "การดูแลป่าชุมชนร่วมกับประชาชน ส่งเสริมความสามารถในการพึ่งพาป่าไม้อย่างยั่งยืน" },
    { title: "1.28 ด้านการส่งเสริมอาชีพและแก้ปัญหาความยากจน", icon: TrendingUp, desc: "การพัฒนาฝีมือแรงงาน ส่งเสริมผู้สูงอายุ และการกระจายโอกาสสร้างรายได้ที่เหมาะสม" },
    { title: "1.29 ด้านการเกษตร", icon: TrendingUp, desc: "เน้นการบริหารห่วงโซ่อุปทานเกษตร (Supply Chain) แปรรูปผลผลิตเพื่อสร้างมูลค่าเพิ่ม (Value Added)" },
    { title: "1.30 ด้านการประมงและการปศุสัตว์", icon: TrendingUp, desc: "ส่งเสริมวิชาการและแหล่งน้ำสำหรับบ่อปลาและปศุสัตว์ขนาดเล็กของชุมชน" },
    { title: "1.31 ด้านการบริการและท่องเที่ยว", icon: Map, desc: "ส่งเสริมแลนด์มาร์คสำคัญ เช่น มอหินขาว การจัดพื้นที่สี่แยกบ้านห้วยชัน ขยายจุดแวะพักริมทาง" },
    { title: "1.32 ด้านอุตสาหกรรม", icon: Cpu, desc: "การควบคุมมลพิษด้านอุตสาหกรรมเกษตรแปรรูปในจังหวัด" },
    { title: "1.33 ด้านการพาณิชย์และกลุ่มอาชีพ", icon: TrendingUp, desc: "สนับสนุนวิสาหกิจชุมชนและการตลาดรูปแบบใหม่ผ่านแพลตฟอร์มดิจิทัล" },
    { title: "1.34 ด้านแรงงาน", icon: Users, desc: "การคุ้มครองสิทธิ์และรักษามาตรฐานความปลอดภัยแรงงานก่อสร้างและพัฒนาฝีมือชุมชน" },
    { title: "1.35 ด้านกีฬาและนันทนาการ", icon: TrendingUp, desc: "การก่อสร้างลานกีฬาและหลังคาโดมอเนกประสงค์เพื่อโรงเรียนมาตรฐานสากล" },
    { title: "1.36 ด้านรายได้", icon: TrendingUp, desc: "เป้าหมายการกระจายรายได้และลดดัชนีจินี (Gini Coefficient) ของประชากรภาคชัยภูมิ" },
    { title: "1.37 ด้านอื่น ๆ", icon: Lightbulb, desc: "กลุ่มชาติพันธุ์ มอลอง ชนเผ่า และการขับเคลื่อนนวัตกรรมท้องถิ่น" }
  ];

  const part2Issues = [
    {
      num: 1,
      title: "การพัฒนาการศึกษา ศาสนา วัฒนธรรม และการกีฬา",
      strategy: "สนับสนุน พัฒนา ปรับปรุงสิ่งอำนวยความสะดวกและโครงสร้างพื้นฐานที่เอื้อต่อการเรียนรู้",
      kpis: [
        "อาคารอเนกประสงค์ที่ปลอดภัย มั่นคง ได้มาตรฐาน ร้อยละ 80",
        "ร้อยละ 80 ของครู นักเรียน ผู้ปกครอง และบุคคลภายนอกได้รับความสะดวกสบายการเดินทาง",
        "ร้อยละ 80 ความพึงพอใจของประชากรและผู้มีส่วนได้เสีย"
      ],
      projectsCount: 2
    },
    {
      num: 2,
      title: "การสร้างความเข้มแข็งของชุมชนและพัฒนาคุณภาพชีวิต",
      strategy: "การรักษาความสงบเรียบร้อยและความปลอดภัยในชีวิต ยกระดับการป้องกันอุบัติภัยและโซล่าเซลล์",
      kpis: [
        "ร้อยละ 80 ของถนนที่รับผิดชอบได้รับการติดตั้งโคมไฟดีส่องสว่างโซล่าเซลล์",
        "จำนวนครั้งการเกิดอุบัติเหตุลดลง ร้อยละ 90",
        "ผู้สูงอายุเข้าร่วมกิจกรรมในวันผู้สูงอายุอย่างน้อยร้อยละ 80 และมีดัชนีความสุขเฉลี่ยร้อยละ 80"
      ],
      projectsCount: 2
    },
    {
      num: 3,
      title: "การพัฒนาด้านการท่องเที่ยว",
      strategy: "สนับสนุนส่งเสริมการจัดกิจกรรมกระตุ้นท่องเที่ยว ปรับปรุงจุดแวะพักสุขาสาธารณะและบริการ",
      kpis: [
        "ร้อยละจำนวนนักท่องเที่ยวเติบโตอย่างน้อยร้อยละ 10",
        "การกระจายรายได้สู่ผู้ค้าพืชผลทางเกษตรและงานหัตถกรรมในแหล่งท่องเที่ยวเพิ่มขึ้น",
        "ความพึงพอใจของนักท่องเที่ยวและผู้รับบริการ ร้อยละ 80"
      ],
      projectsCount: 2
    },
    {
      num: 4,
      title: "การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าผลผลิตทางการเกษตร",
      strategy: "ปรับปรุงผิวจราจรเพื่อเชื่อมโยงเส้นทางเกษตร พัฒนาและขุดลอกแก้มลิง/สระลานกักเก็บน้ำแก้ไขภัยแล้ง",
      kpis: [
        "ประชาชนร้อยละ 80 พึงพอใจและได้สัญจรขนส่งสินค้าเกษตรได้รวดเร็วทันตลาด",
        "พื้นที่กักเก็บน้ำเพื่ออุปโภคบริโภคและเลี้ยงสัตว์ในหน้าแล้งขยายตัวเพิ่มขึ้นร้อยละ 20"
      ],
      projectsCount: 4
    },
    {
      num: 5,
      title: "การบริหารจัดการบ้านเมืองที่ดี",
      strategy: "พัฒนาปรับปรุงอาคารสาธารณประโยชน์เพื่อเป็นศูนย์รวมจัดเวทีประชาคมและการมีส่วนร่วม",
      kpis: [
        "ร้อยละ 80 ของประชากรได้ใช้ศาลาประชาคม อบจ. จังหวัดชัยภูมิ เสนอแนะกระบวนการแผนงาน",
        "การจัดประเมินประธาน คณะผู้บริหาร อบจ. มีหลักความโปร่งใส นิติธรรม และคุณธรรมเชิงประจักษ์"
      ],
      projectsCount: 1
    }
  ];

  const part3SummaryTable = [
    { id: 1, issue: "1. การพัฒนาการศึกษา ศาสนา วัฒนธรรมและการกีฬา", y71: 0, y71_b: 0, y72: 0, y72_b: 0, y73: 2, y73_b: 10261000, y74: 0, y74_b: 0, y75: 0, y75_b: 0, total_p: 2, total_b: 10261000 },
    { id: 2, issue: "2. การสร้างความเข้มแข็งของชุมชนและพัฒนาคุณภาพชีวิต", y71: 1, y71_b: 500000, y72: 1, y72_b: 3000000, y73: 1, y73_b: 3000000, y74: 1, y74_b: 3000000, y75: 1, y75_b: 3000000, total_p: 2, total_b: 15500000 },
    { id: 3, issue: "3. การพัฒนาด้านการท่องเที่ยว", y71: 1, y71_b: 1000000, y72: 2, y72_b: 7301000, y73: 1, y73_b: 1000000, y74: 1, y74_b: 1000000, y75: 1, y75_b: 1000000, total_p: 2, total_b: 11301000 },
    { id: 4, issue: "4. การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าเกษตร", y71: 1, y71_b: 500000, y72: 1, y72_b: 487000, y73: 0, y73_b: 0, y74: 1, y74_b: 500000, y75: 1, y75_b: 500000, total_p: 4, total_b: 1987000 },
    { id: 5, issue: "5. การบริหารจัดการบ้านเมืองที่ดี", y71: 0, y71_b: 0, y72: 0, y72_b: 0, y73: 0, y73_b: 0, y74: 1, y74_b: 1542000, y75: 0, y75_b: 0, total_p: 1, total_b: 1542000 },
  ];

  const part3DetailProjects = [
    {
      id: "obc_edu_01",
      title: "ก่อสร้างอาคารอเนกประสงค์ขนาดเล็กมีชั้นลอย โรงเรียนเกษตรสมบูรณ์วิทยาคม",
      issue: "การพัฒนาการศึกษา ศาสนา วัฒนธรรมและการกีฬา",
      objective: "1. เพื่อก่อสร้างอาคารที่มีความปลอดภัย มั่นคง และได้มาตรฐาน\n2. เพื่อให้โรงเรียนเกษตรสมบูรณ์วิทยาคมมีพื้นที่ดำเนินกิจกรรมทางวิชาการและพัฒนาทักษะผู้เรียนอย่างพอเพียง",
      target: "ก่อสร้างอาคารอเนกประสงค์ขนาดเล็กมีชั้นลอย จำนวน 1 หลัง ดำเนินการตามแบบแปลน สน.คท. (ปรับปรุง 2545)",
      b71: 0, b72: 0, b73: 7289000, b74: 0, b75: 0,
      expected: "ครู นักเรียน และบุคลากรทางการศึกษามีคุณภาพชีวิตที่ดีขึ้น ได้เรียนรู้และบริหารทักษะในอาคารมาตรฐาน ชุมชนและผู้ปกครองเห็นความพร้อมสากล เกิดความเชื่อมั่นและให้การยอมรับอย่างกว้างขวาง",
      owner: "กองการศึกษา ศาสนาและวัฒนธรรม"
    },
    {
      id: "obc_edu_02",
      title: "ก่อสร้างหลังคาโดมอเนกประสงค์ โรงเรียนโป่งนกประชาสามัคคี",
      issue: "การพัฒนาการศึกษา ศาสนา วัฒนธรรมและการกีฬา",
      objective: "1. จัดให้มีพื้นที่ร่มสำหรับเรียนการสอนและกิจกรรมทางกีฬานันทนาการ\n2. เพิ่มศักยภาพด้านสุขภาวะและสตรีทสปอร์ตของเยาวชนเทียบเท่าโรงเรียนสากล",
      target: "ก่อสร้างโดมเหล็ก ขนาดกว้าง 20.00 ม. ยาว 54.00 ม. ตามแบบมาตรฐาน อบจ.ชัยภูมิ",
      b71: 0, b72: 0, b73: 2972000, b74: 0, b75: 0,
      expected: "เยาวชนได้รับการส่งเสริมพฤติกรรมรอบคอบและปลอดภัยจากแสงแดดจัด มีลานกิจกรรมที่ยืดหยุ่น ประชาชนทั่วไปสามารถมาใช้ประโยชน์เพื่อวันประชุมชุมชน",
      owner: "กองการศึกษา ศาสนาและวัฒนธรรม"
    },
    {
      id: "obc_safe_01",
      title: "ติดตั้งโคมไฟส่องสว่างด้วยระบบโซล่าเซลส์ บนเส้นทางบ้านเล่า-บ้านนาวัง อ.เมือง ชัยภูมิ",
      issue: "การสร้างความเข้มแข็งของชุมชนและพัฒนาคุณภาพชีวิต",
      objective: "1. เพื่อเพิ่มทัศนวิสัยความปลอดภัยในชีวิตและทรัพย์สินประชาชน\n2. เพื่อลดและป้องกันการเกิดอุบัติเหตุทางถนนในช่วงเวลาค่ำคืนและหมอกจัด",
      target: "ติดตั้งโคมไฟส่องสว่างพลังงานแสงอาทิตย์ (All-In-One) ไม่ต่ำกว่า 60W พร้อมเสากัลวาไนซ์กันสนิมสูง 6 เมตร และฐานราก จำนวน 8 ชุด (ชุดละ 62,500 บาท)",
      b71: 0, b72: 500000, b73: 0, b74: 0, b75: 0,
      expected: "ประชาชนสัญจรและแลกเปลี่ยนสินค้าในช่วงเวลากลางคืนด้วยความปลอดภัย ดัชนีความกลัวอาชญากรรมลดลง เกิดความสงบเรียบร้อยในเขต อบจ.",
      owner: "กองช่าง"
    },
    {
      id: "obc_social_01",
      title: "จัดงานวันผู้สูงอายุ",
      issue: "การสร้างความเข้มแข็งของชุมชนและพัฒนาคุณภาพชีวิต",
      objective: "1. สืบสานวัฒนธรรมและประเพณีรากเหง้าอันเป็นร่มเย็นของสังคมไทย\n2. ส่งเสริมโอกาสและความตระหนักทางสังคมแก่ร่มโพธิ์ร่มไทรของครอบครัว\n3. จัดบริการตรวจและรักษาคัดกรองกายสัมผัส-สุขภาพผู้สูงวัยเบื้องต้น",
      target: "จัดมวลประเพณีและกิจกรรมนันทนาการส่งเสริมความรัก มีกิจกรรมทางพุทธศาสนาและจัดสุขภาพผู้สูงอายุในจังหวัดชัยภูมิ ปีละ 2,000 คน",
      b71: 3000000, b72: 3000000, b73: 3000000, b74: 3000000, b75: 3000000,
      expected: "เยาวชนรุ่นหลังและผู้ใหญ่มีสายใยผูกพักในความกตัญญู ผู้สูงวัยได้รับชมรมและสร้างเกียรติยศความสุข มีผลเชิงบวกในการส่งเสริมนวัตกรรมสุขภาพที่สมดุลยั่งยืน",
      owner: "กองสวัสดิการและสังคม"
    },
    {
      id: "obc_tour_01",
      title: "ส่งเสริมการท่องเที่ยวมอหินขาว",
      issue: "การพัฒนาด้านการท่องเที่ยว",
      objective: "1. ตอกย้ำภาพลักษณ์แลนด์มาร์คโบราณสถานหิน 5 ต้น อันเป็นแกนหมุนเศรษฐกิจท่องเที่ยวชัยภูมิ\n2. จัดการตลาดทางเลือกใหม่ผานสื่อโซเชียลเพื่อสร้างจุดหมายปลายทางยอดนิยมอันดับโลก",
      target: "จัดกิจกรรมเทศกาลเคาท์ดาวน์ส่งท้ายปีเก่าต้อนรับปีใหม่ งานแสดงสินค้าและนิทรรศการมอหินขาว ต.ท่าหินโงม อ.เมืองชัยภูมิ ประชาสัมพันธ์ผ่านเพจ/ทีวีสาธารณะ",
      b71: 1000000, b72: 1000000, b73: 1000000, b74: 1000000, b75: 1000000,
      expected: "แผงการค้า แหล่งพักผ่อน และร้านค้าชุมชนรอบมอหินขาวมีรายได้เพิ่มขึ้นอย่างต่อเนื่องไม่ต่ำกว่าร้อยละ 10 ดึงดูดการลงทุนการท่องเที่ยวเชิงนิเวศ",
      owner: "สำนักปลัด อบจ."
    },
    {
      id: "obc_tour_02",
      title: "พัฒนาพื้นที่สี่แยกบ้านห้วยชัน ต.นาฝาย อ.เมืองชัยภูมิ เพื่อการท่องเที่ยวและทางเดินเท้าสร้างรายได้",
      issue: "การพัฒนาด้านการท่องเที่ยว",
      objective: "1. สร้างจุดแวะพักริมทางมาตรฐานและเปิดลานจำหน่ายสินค้าหัตถกรรม ชา สมุนไพร ของที่ระลึกของกลุ่มสตรี\n2. ยกระดับการตกแต่งภูมิสถาปัตยกรรมและความทันสมัยเชิงพาณิชย์ของจังหวัด",
      target: "ก่อสร้างอาคารร้านค้าขนาด 5.00x40.00 ม. จำนวน 2 หลัง, รางระบายน้ำรอบพื้นที่ 147.80 ม., ลานจอดรถบล็อคหญ้ากว้าง 5,652 ตร.ม., สุขาชาย 1 หลัง, สุขาหญิง 1 หลัง",
      b71: 0, b72: 6301000, b73: 0, b74: 0, b75: 0,
      expected: "นักท่องเที่ยวมีพื้นที่จอดพักรถผ่อนคลายความเหนื่อยล้าในการสัญจร เกิดอาชีพและผลกระทบทางชีวภาพ เกษตรกรจำหน่ายพืชผักผลผลิตปลอดภัยได้ตลาดโดยตรง",
      owner: "สำนักปลัด อบจ."
    },
    {
      id: "obc_infra_01",
      title: "ปรับปรุงถนนหินคลุกบดอัดแน่น สายทางบ้านนาระยะ ต.วังทอง-บ้านหนองกระทุ่มทอง ต.เจาทอง อ.ภักดีชุมพล",
      issue: "การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าผลผลิตทางการเกษตร",
      objective: "1. เพิ่มความสะดวกทางระบบคมนาคมและการเชื่อมโยงการเดินทาง\n2. ลดปัญหาล้อติดหล่มดินอ่อนตัว ช่วยขนถ่ายหัวมัน อ้อย อ้อยหวาน และข้าวได้สะดวกรวดเร็ว",
      target: "ปรับปรุงสายทางเดิมจากถนนลูกรัง เป็นถนนหินคลุกบดอัดแน่น กว้าง 5.00 เมตร ยาว 550.00 เมตร หนา 0.15 เมตร (ปริมาตรหินคลุกไม่น้อยกว่า 412.50 ลบ.ม.)",
      b71: 0, b72: 0, b73: 0, b74: 500000, b75: 0,
      expected: "โครงข่ายคมนาคมอำเภอภักดีชุมพลมีความคล่องตัวอย่างมีเสถียรภาพ ประมูลผลผลิตทางการเกษตรเดินทางส่งรวดเร็ว ไม่สูญเสียความชื้นและมูลค่า",
      owner: "กองช่าง"
    },
    {
      id: "obc_infra_02",
      title: "ก่อสร้างถนนคอนกรีตเสริมเหล็ก สายทางบ้านหนองคู อ.บ้านแท่น-บ้านดอนไก่เถื่อน อ.ภูเขียว",
      issue: "การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าผลผลิตทางการเกษตร",
      objective: "ยกระดับถนนพิกัดหลักทางเดินหลวงท้องถิ่นให้เป็น คสล. เพื่อรับน้ำหนักรถขนยางพาราและพืชรถพ่วง ได้คงทนถาวร",
      target: "ก่อสร้าง คสล. ผิวจราจรกว้าง 5.00 ม. ยาว 151.00 ม. หนา 0.15 ม. หรือ พท.ไม่น้อยกว่า 755 ตร.ม. พร้อมไหล่ทางข้างละ 0.50 ม.",
      b71: 0, b72: 0, b73: 0, b74: 0, b75: 500000,
      expected: "ลดและปิดช่องทางความเสี่ยงฝุ่นรบกวนบ้านเรือนและเด็กเล็ก ชุมชนมีทางเชื่อมเกรดพรีเมียม ขับเคลื่อนการเปิดตลาดและท่องเที่ยวอย่างยั่งยืน",
      owner: "กองช่าง"
    },
    {
      id: "obc_water_01",
      title: "ขุดลอกลำห้วยหนองอ้อไทย บ้านต้อนอุดม อ.บ้านเขว้า-บ้านโปร่งเกตุ อ.เมืองชัยภูมิ",
      issue: "การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าผลผลิตทางการเกษตร",
      objective: "1. แก้ไขปัญหาน้ำหลากท่วมแปลงข้าวและปัญหาภัยแล้งขาดแคลนในรอบปียาวนาน\n2. ขยายพื้นที่แก้มลิงเพื่อการเพาะพันธุ์ปลาน้ำจืดธรรมชาติต่อยอดอาหารชุมชน",
      target: "ขุดลอกขยายแนวตลิ่งตื้นเขิน ปากกว้าง 25.00 ม. ก้นกว้าง 19.00 ม. ยาว 450.00 ม. ขุดลึกลงกว่าเดิม 1.00 ม. (รวมลึก 3.00 ม.) ปริมาตรดินขุดไม่น้อยกว่า 12,600 ลบ.ม.",
      b71: 500000, b72: 0, b73: 0, b74: 0, b75: 0,
      expected: "มีพื้นที่กักเก็บน้ำเพิ่มขึ้นเฉลี่ยร้อยละ 20 ครัวเรือนโดยรอบและสมาชิกประมงมีน้ำสูบทำแผนนาปรัง มีสิทธิเสมอภาคในการเปิดปิดจ่ายน้ำได้อย่างสันติสุข",
      owner: "กองช่าง"
    },
    {
      id: "obc_water_02",
      title: "ขุดลอกสระน้ำเสลาร้าง บ้านเสลา ต.บ้านชวน อ.บำเหน็จณรงค์ จังหวัดชัยภูมิ",
      issue: "การพัฒนาโครงสร้างพื้นฐานและเพิ่มมูลค่าผลผลิตทางการเกษตร",
      objective: "ฟื้นฟูสระน้ำสาธารณะเก่าเสื่อมสภาพให้สอดรับกับการใช้นโยบายสระน้ำประจำกองช่าง เพื่อเป็นสิ่งรองรับน้ำอุปโภคบริโภคประจำอำเภอ",
      target: "ขุดลอกสระน้ำพืนที่ 6,706.54 ตร.ม. ยาวเส้นรอบรูป 330.07 ม. ลึกลงกว่าเดิมเฉลี่ย 1.20 ม. ได้ปริมตรดินขุดไม่ต่ำกว่า 7,699.21 ลบ.ม. ชันเอียง 1:1.5",
      b71: 0, b72: 487000, b73: 0, b74: 0, b75: 0,
      expected: "ประชาชนกว่า 500 ครัวเรือน ได้รับความอุ่นใจทางความมั่นคงด้านน้ำประปาท้องถิ่น ปศุสัตว์มีแหล่งน้ำจืดดื่มกินอุดมสมบูรณ์ในฤดูแล้ง",
      owner: "กองช่าง"
    },
    {
      id: "obc_gov_01",
      title: "ปรับปรุงอาคารศาลาประชาคม จังหวัดชัยภูมิ (ระยะที่ 2)",
      issue: "การบริหารจัดการบ้านเมืองที่ดี",
      objective: "ยกระดับโครงสร้างและตกแต่งเสถียรภาพศาลาประชาคม อบจ. เพื่อความมั่นคง ทันสมัย มีสิ่งอำนวยความสะดวกครบถ้วนและประหยัดพลังงาน",
      target: "เปลี่ยนฝ้าเพดานแผ่นไม้อัด OSB 926 ตร.ม., งานผนังกระจกใสอลูมิเนียมหนา 6 มม. พท. 133 ตร.ม., ประตูหน้าต่างกระจก, งานสีน้ำทาภายนอก/ใน พท. 1,983 ตร.ม.",
      b71: 0, b72: 0, b73: 0, b74: 1542000, b75: 0,
      expected: "มีศาลาเอนกประสงค์สาธารณะที่กว้างขวาง สว่างไสว สะอาด ปลอดภัย สำหรับรองรับงานเทศกาล งานศิลปวัฒนธรรม ชุมชนสามารถเข้าจัดการเวทีสอบถามงบประมาณและการพัฒนาอย่างเท่าเทียมและใกล้ชิด",
      owner: "สำนักปลัด อบจ."
    }
  ];

  const dynamicDetailProjects = dynProjects.map(p => ({
    id: p.id,
    title: p.title,
    issue: strategies.find(s => s.id === p.strategyId)?.title || "ยุทธศาสตร์การพัฒนาทางด้านสังคม",
    objective: p.objective || "เพื่อยกระดับโครงสร้างพื้นฐานและบริการสาธารณะในถิ่นฐาน",
    target: p.target || "ตามประมาณการแผนพัฒนาของส่วนโยธา/กองช่าง",
    b71: p.b71 || 0,
    b72: p.b72 || 0,
    b73: p.b73 || 0,
    b74: p.b74 || 0,
    b75: p.b75 || 0,
    expected: p.expectedResults || "ประชาชนได้รับคุณภาพชีวิตที่ดีขึ้น มีความสะดวกปลอดภัยสากล",
    owner: p.department || "กองช่าง"
  }));

  const activeDetailProjects = dynamicDetailProjects.length > 0 ? dynamicDetailProjects : part3DetailProjects;

  const computedSummaryTable = strategies.map((strat, i) => {
    const stratProjects = dynProjects.filter(p => p.strategyId === strat.id);
    
    const countY71 = stratProjects.filter(p => (p.b71 || 0) > 0).length;
    const sumY71 = stratProjects.reduce((sum, p) => sum + (p.b71 || 0), 0);
    const countY72 = stratProjects.filter(p => (p.b72 || 0) > 0).length;
    const sumY72 = stratProjects.reduce((sum, p) => sum + (p.b72 || 0), 0);
    const countY73 = stratProjects.filter(p => (p.b73 || 0) > 0).length;
    const sumY73 = stratProjects.reduce((sum, p) => sum + (p.b73 || 0), 0);
    const countY74 = stratProjects.filter(p => (p.b74 || 0) > 0).length;
    const sumY74 = stratProjects.reduce((sum, p) => sum + (p.b74 || 0), 0);
    const countY75 = stratProjects.filter(p => (p.b75 || 0) > 0).length;
    const sumY75 = stratProjects.reduce((sum, p) => sum + (p.b75 || 0), 0);

    const totalStrategyCount = stratProjects.length;
    const totalStrategyBudget = stratProjects.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);

    return {
      id: i + 1,
      issue: `${i + 1}. ${strat.title}`,
      y71: countY71,
      y71_b: sumY71,
      y72: countY72,
      y72_b: sumY72,
      y73: countY73,
      y73_b: sumY73,
      y74: countY74,
      y74_b: sumY74,
      y75: countY75,
      y75_b: sumY75,
      total_p: totalStrategyCount,
      total_b: totalStrategyBudget
    };
  });

  const activeSummaryTable = dynamicDetailProjects.length > 0 ? computedSummaryTable : part3SummaryTable;

  const totalSum = activeSummaryTable.reduce((acc, row) => ({
    y71: acc.y71 + row.y71,
    y71_b: acc.y71_b + row.y71_b,
    y72: acc.y72 + row.y72,
    y72_b: acc.y72_b + row.y72_b,
    y73: acc.y73 + row.y73,
    y73_b: acc.y73_b + row.y73_b,
    y74: acc.y74 + row.y74,
    y74_b: acc.y74_b + row.y74_b,
    y75: acc.y75 + row.y75,
    y75_b: acc.y75_b + row.y75_b,
    total_p: acc.total_p + row.total_p,
    total_b: acc.total_b + row.total_b
  }), { y71: 0, y71_b: 0, y72: 0, y72_b: 0, y73: 0, y73_b: 0, y74: 0, y74_b: 0, y75: 0, y75_b: 0, total_p: 0, total_b: 0 });

  const filteredProjects = activeDetailProjects.filter(p => 
    p.title.toLowerCase().includes(projectSearch.toLowerCase()) || 
    p.issue.toLowerCase().includes(projectSearch.toLowerCase()) || 
    p.owner.toLowerCase().includes(projectSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 bg-stone-50/50 p-2 sm:p-4 rounded-3xl border border-stone-100/50">
      {/* Header section with print capabilities */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">
              อบจ.ชัยภูมิ เทมเพลตมาตรฐาน
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight font-sans">
            แผนพัฒนาท้องถิ่น ฉบับที่ 3 (พ.ศ. 2571 - 2575)
          </h1>
          <p className="text-stone-500 text-sm mt-1 max-w-2xl">
            ตามหนังสือกระทรวงมหาดไทย ที่ มท 0810.3/ว 10594 แนะนำแนวปฏิบัติเตรียมความพร้อมจัดทำแผนพัฒนาองค์การเรียนรู้ พ.ศ. 2548 และที่แก้ไขเพิ่มเติม
          </p>
        </div>
        <button 
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-stone-900/10 transition-all hover:bg-stone-800 hover:translate-y-[-1px] no-print"
        >
          <Printer size={18} />
          <span>พิมพ์เอกสาร PDF</span>
        </button>
      </div>

      {/* Styled top navigation tabs resembling folders */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200/60 pb-1 no-print">
        {[
          { key: 'cover', label: 'คำนำ & โครงสร้างแผน', icon: BookOpen },
          { key: 'part1', label: 'ส่วนที่ 1: สภาพทั่วไป & ข้อมูลพื้นฐาน', icon: Map },
          { key: 'part2', label: 'ส่วนที่ 2: ประเด็นยุทธศาสตร์สังคม', icon: Layers },
          { key: 'part3', label: 'ส่วนที่ 3: แผนปฏิบัติการ ผ.01 & ผ.02', icon: FileSpreadsheet },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex items-center gap-2 rounded-t-2xl px-5 py-3 text-sm font-semibold transition-all duration-250 border-b-2 ${
              activeTab === tab.key
                ? 'bg-white border-emerald-500 text-emerald-700 shadow-stone-100 shadow-sm font-bold scale-[1.02]'
                : 'border-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100/50'
            }`}
          >
            <tab.icon size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* RENDER ACTIVE TAB */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-100/80">
        
        {/* TAB 1: COVER, PREAMBLE & PREPARATION */}
        {activeTab === 'cover' && (
          <div className="space-y-8">
            <div className="text-center py-8 border-b border-stone-100">
              <span className="text-stone-400 font-mono tracking-widest uppercase text-xs block mb-2">ตอกย้ำมาตรฐาน อปท.</span>
              <h2 className="text-3xl font-extrabold text-stone-900 max-w-2xl mx-auto leading-tight font-sans">
                แผนพัฒนาท้องถิ่น (พ.ศ. 2571 - 2575) องค์การบริหารส่วนจังหวัดชัยภูมิ
              </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full mt-6"></div>
              <div className="mt-8 space-y-2 text-stone-600">
                <p className="font-semibold text-stone-800">ดร.สุริยะ หินเมืองเก่า Ph.D. อาชญาวิทยาและการบริหารงานยุติธรรม</p>
                <p className="text-sm">ผู้เรียบเรียงและปรับปรุงเพื่อการใช้งานของระบบแผนดิจิทัลแห่งชาติ</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-stone-900 border-l-4 border-emerald-500 pl-3">บทนำและการจัดเตรียมแผนพัฒนา</h3>
                <p className="text-stone-600 leading-relaxed text-sm">
                  แผนพัฒนาท้องถิ่น ฉบับที่ 3 (พ.ศ. 2571-2575) นี้ได้รับการจัดทำขึ้นเพื่อเตรียมความพร้อมให้กับองค์กรปกครองส่วนท้องถิ่น ในการสอดคล้องนโยบายตามหนังสือกระทรวงมหาดไทย ดำเนินกิจกรรมเพื่อประโยชน์เกิดสุขแก่ชาวบ้านและประชาชนสูงสุด
                </p>
                <p className="text-stone-600 leading-relaxed text-sm">
                  แนวทางการบูรณาการมีความเชื่อมโยงกับยุทธศาสตร์ชาติ 20 ปี แผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ ฉบับที่ 13 (รวมไปถึงการวางรากฐานเข้าสู่แผนฉบับที่ 14) และเป้าหมายการพัฒนาที่ยั่งยืน (SDGs) ขององค์การสหประชาชาติ
                </p>
              </div>

              <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100 space-y-4">
                <span className="text-xs font-bold text-stone-400 tracking-wider block uppercase">สารบัญโครงสร้างโครงการ</span>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm border-b border-stone-200/50 pb-2">
                    <span className="font-medium text-stone-700">ปก / คำนำ / การจัดเตรียมแผนความพร้อม</span>
                    <span className="text-emerald-600 font-mono font-bold">1 - 2</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-stone-200/50 pb-2">
                    <span className="font-medium text-stone-700">ส่วนที่ 1: สภาพทั่วไปและฐานข้อมูลพื้นฐาน 37 ด้าน</span>
                    <span className="text-emerald-600 font-mono font-bold">3 - 22</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-stone-200/50 pb-2">
                    <span className="font-medium text-stone-700">ส่วนที่ 2: วิสัยทัศน์ แผนชาติ และยุทธศาสตร์พัฒนา</span>
                    <span className="text-emerald-600 font-mono font-bold">23 - 42</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-1">
                    <span className="font-medium text-stone-700">ส่วนที่ 3: แผนปฏิบัติการสู่ประสิทธิผล ผ.01 & ผ.02</span>
                    <span className="text-emerald-600 font-mono font-bold">43 - 64</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PART 1: 37 ASPECTS */}
        {activeTab === 'part1' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900 border-l-4 border-emerald-500 pl-3">ส่วนที่ 1 : สภาพทั่วไปและข้อมูลพื้นฐาน</h3>
              <p className="text-stone-500 text-sm mt-1">
                ฐานข้อมูลความจุหลัก 37 ด้านของการบริหารเพื่อประเมินความสอดคล้องเชิงยุทธศาสตร์ก่อนดำเนินงานจริง คลุมถึงประชากร โครงสร้างพิกัดดิจิทัล แหล่งน้ำ และสังคมสงเคราะห์
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {part1Aspects.map((aspect, index) => {
                const IconComp = aspect.icon;
                const isExpanded = activePart1Section === index;
                return (
                  <div 
                    key={index}
                    onClick={() => setActivePart1Section(isExpanded ? null : index)}
                    className={`rounded-2xl border p-5 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-emerald-300 ${
                      isExpanded 
                        ? 'bg-emerald-50/20 border-emerald-500/80 shadow-sm col-span-full' 
                        : 'bg-white border-stone-100'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${isExpanded ? 'bg-emerald-500 text-white' : 'bg-stone-50 text-stone-500'}`}>
                        <IconComp size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-stone-900">{aspect.title}</h4>
                          <ChevronRight size={16} className={`text-stone-400 transition-transform ${isExpanded ? 'rotate-90 text-emerald-600' : ''}`} />
                        </div>
                        <p className={`text-xs text-stone-500 mt-1 leading-relaxed ${isExpanded ? '' : 'line-clamp-2'}`}>
                          {aspect.desc}
                        </p>
                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-emerald-100/50 flex flex-wrap gap-2">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white border border-stone-200/50 text-stone-600">
                              อบจ.ชัยภูมิ แผนพัฒนาฉบับ 3
                            </span>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white border border-stone-200/50 text-stone-600">
                              สัญชาตญาณความปลอดภัย
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PART 2: STRATEGIC ISSUES, NATIONAL STRATEGY & SWOT */}
        {activeTab === 'part2' && (
          <div className="space-y-8">
            <div className="border-b border-stone-100 pb-4">
              <h3 className="text-lg font-bold text-stone-900 border-l-4 border-emerald-500 pl-3">ส่วนที่ 2: ประเด็นการพัฒนาท้องถิ่น (ยุทธศาสตร์ชัยภูมิ)</h3>
              <p className="text-stone-500 text-sm mt-1">
                วิสัยทัศน์ อบจ.ชัยภูมิ: “พัฒนาชัยภูมิเป็นศูนย์กลางเชื่อมโยงทุกภูมิภาค ประชาชนมั่นคงเป็นสุข เศรษฐกิจพัฒนาอย่างยั่งยืน การศึกษาเป็นเลิศ สังคมมีความเป็นธรรม ใช้ทรัพยากรอย่างคุ้มค่า ดำเนินชีวิตตามหลักปรัชญาของเศรษฐกิจพอเพียง”
              </p>
            </div>

            {/* Preparation Strategy Accordion */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-stone-900">1. การเชื่อมโยงยุทธศาสตร์ชาติ & แผนพัฒนาเศรษฐกิจ ฉบับที่ 13</h4>
                <div className="space-y-3">
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 text-xs">
                    <span className="font-bold text-stone-700 block mb-1">ยุทธศาสตร์ชาติ 20 ปี (พ.ศ. 2561-2580)</span>
                    เชื่อมโยงโดยตรงกับยุทธศาสตร์ด้านความมั่นคง ยุทธศาสตร์สร้างความสามารถในการแข่งขัน ยุทธศาสตร์พัฒนาศักยภาพทรัพยากรมนุษย์ และการสร้างการเติบโตบนคุณภาพชีวิตที่เป็นมิตรต่อสิ่งแวดล้อม
                  </div>
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 text-xs">
                    <span className="font-bold text-stone-700 block mb-1">แผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ ฉบับที่ 13</span>
                    สอดคล้องกับมิติโอกาสและความเสมอภาค หมุดหมายที่ 8 (ไทยมีพื้นที่และเมืองอัจฉริยะที่น่าอยู่ ปลอดภัย เติบโตยั่งยืน) หมุดหมายที่ 2 (จุดหมายการท่องเที่ยวเน้นคุณภาพยั่งยืน) และหมุดหมายที่ 12 (กำลังคนสมรรถนะสูง)
                  </div>
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 text-xs">
                    <span className="font-bold text-stone-700 block mb-1">เป้าหมายการพัฒนาที่ยั่งยืน (SDGs)</span>
                    เชื่อมต่อเป้าหมายที่ 4 (คุณภาพการศึกษาอย่างเท่าเทียม), เป้าหมายที่ 6 (การจัดการน้ำและสุขอนามัยยั่งยืน), เป้าหมายที่ 8 (งานที่มีผลิตภาพและงานที่เหมาะสมทุกคน), และเป้าหมายที่ 9 (โครงสร้างพื้นฐานที่นวัตกรรม)
                  </div>
                </div>
              </div>

              {/* SWOT/PDCA Principle analysis block */}
              <div className="bg-stone-55 border border-stone-100 rounded-3xl p-6 bg-stone-50/40">
                <h4 className="text-sm font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <Cpu className="text-emerald-600" size={18} />
                  <span>หลักเกณฑ์การวิเคราะห์ SWOT & PDCA</span>
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  จากการประยุกต์ใช้เพื่อการประเมินสถานการณ์จริง ได้ผลลัพธ์ว่าต้องจัดสรรโครงสร้างพื้นฐานที่เอื้ออำนวยแก่การสัญจรขนบการเกษตร ปรับปรุงสระน้ำน้ำแล้ง และรักษาคุณภาพการศึกษาของฝ่ายการเจ้าหน้าที่และกองกองการศึกษาศาสนาและวัฒนธรรม
                </p>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 bg-white border border-stone-200/50 rounded-xl">
                    <span className="font-extrabold text-stone-900 text-base block font-sans">11</span>
                    <span className="text-[10px] text-stone-500">โครงการรวม (อบจ.)</span>
                  </div>
                  <div className="p-3 bg-white border border-stone-200/50 rounded-xl">
                    <span className="font-extrabold text-stone-900 text-base block font-sans">5</span>
                    <span className="text-[10px] text-stone-500">ประเด็นยุทธศาสตร์</span>
                  </div>
                  <div className="p-3 bg-white border border-stone-200/50 rounded-xl">
                    <span className="font-extrabold text-stone-900 text-base block font-sans">26.6 ลบ.</span>
                    <span className="text-[10px] text-stone-500">มูลค่างบรวม 5 ปี</span>
                  </div>
                  <div className="p-3 bg-white border border-stone-200/50 rounded-xl">
                    <span className="font-extrabold text-stone-900 text-base block font-sans">100%</span>
                    <span className="text-[10px] text-stone-500">ดัชนีคุณความโปร่งใส</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List of 5 Strategic issues cards with KPIs */}
            <div className="space-y-4 pt-4">
              <h4 className="text-sm font-bold text-stone-900">2. รายละเอียด 5 ประเด็นการพัฒนาท้องถิ่น (Chaiyaphum PAO)</h4>
              <div className="space-y-4">
                {part2Issues.map((issue) => (
                  <div key={issue.num} className="bg-white border border-stone-200/70 rounded-2xl p-5 hover:shadow-sm transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center justify-center">
                          {issue.num}
                        </span>
                        <h5 className="font-bold text-stone-900 text-sm">{issue.title}</h5>
                      </div>
                      <span className="text-xs bg-stone-100 px-3 py-1 rounded-full font-medium text-stone-600">
                        {issue.projectsCount} โครงการในแผน
                      </span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <p className="text-stone-700">
                        <strong className="text-stone-900">กลยุทธ์/แนวทาง:</strong> {issue.strategy}
                      </p>
                      <div>
                        <strong className="text-stone-900 block mb-1">ตัวชี้วัด (KPIs):</strong>
                        <ul className="list-disc pl-4 space-y-1 text-stone-500">
                          {issue.kpis.map((kpi, idx) => (
                            <li key={idx}>{kpi}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PART 3: ACTION PLANS, PROJECTS & REPORTS ผ.01 & ผ.02 */}
        {activeTab === 'part3' && (
          <div className="space-y-8">
            
            {/* Template Summary table (ผ.01) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 border-l-4 border-emerald-500 pl-3">บัญชีสรุปโครงการพัฒนาท้องถิ่น (แบบ ผ.01)</h3>
                  <p className="text-stone-500 text-xs mt-1">ตารางคำนวนเปรียบเทียบจำนวนโครงการและกรอบสัดส่วนงบประมาณ (พ.ศ. 2571 - 2575)</p>
                </div>
                <span className="bg-stone-100 text-stone-700 text-xs font-mono font-bold px-3 py-1 rounded border border-stone-200">แบบ ผ.01</span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-stone-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-stone-50/80 text-stone-600 font-bold border-b border-stone-200">
                    <tr>
                      <th className="px-4 py-3" rowSpan={2}>ประเด็นยุทธศาสตร์หลัก</th>
                      <th className="px-4 py-2 text-center" colSpan={2}>ปี 2571</th>
                      <th className="px-4 py-2 text-center" colSpan={2}>ปี 2572</th>
                      <th className="px-4 py-2 text-center" colSpan={2}>ปี 2573</th>
                      <th className="px-4 py-2 text-center" colSpan={2}>ปี 2574</th>
                      <th className="px-4 py-2 text-center" colSpan={2}>ปี 2575</th>
                      <th className="px-4 py-2 text-center border-l border-stone-200" colSpan={2}>สรุปรวมหลัก 5 ปี</th>
                    </tr>
                    <tr className="bg-stone-100/50 border-b border-stone-200">
                      <th className="px-2 py-2 text-center font-medium">โครงการ</th>
                      <th className="px-2 py-2 text-right font-medium">งบ (บาท)</th>
                      <th className="px-2 py-2 text-center font-medium">โครงการ</th>
                      <th className="px-2 py-2 text-right font-medium">งบ (บาท)</th>
                      <th className="px-2 py-2 text-center font-medium">โครงการ</th>
                      <th className="px-2 py-2 text-right font-medium">งบ (บาท)</th>
                      <th className="px-2 py-2 text-center font-medium">โครงการ</th>
                      <th className="px-2 py-2 text-right font-medium">งบ (บาท)</th>
                      <th className="px-2 py-2 text-center font-medium">โครงการ</th>
                      <th className="px-2 py-2 text-right font-medium">งบ (บาท)</th>
                      <th className="px-2 py-2 text-center font-bold border-l border-stone-200">โครงการ</th>
                      <th className="px-2 py-2 text-right font-bold">งบรวม (บาท)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-medium">
                    {part3SummaryTable.map((row) => (
                      <tr key={row.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-stone-900 max-w-xs">{row.issue}</td>
                        <td className="px-2 py-3 text-center text-stone-500">{row.y71 || '-'}</td>
                        <td className="px-2 py-3 text-right text-stone-600">{row.y71_b ? row.y71_b.toLocaleString() : '-'}</td>
                        <td className="px-2 py-3 text-center text-stone-500">{row.y72 || '-'}</td>
                        <td className="px-2 py-3 text-right text-stone-600">{row.y72_b ? row.y72_b.toLocaleString() : '-'}</td>
                        <td className="px-2 py-3 text-center text-stone-500">{row.y73 || '-'}</td>
                        <td className="px-2 py-3 text-right text-stone-600">{row.y73_b ? row.y73_b.toLocaleString() : '-'}</td>
                        <td className="px-2 py-3 text-center text-stone-500">{row.y74 || '-'}</td>
                        <td className="px-2 py-3 text-right text-stone-600">{row.y74_b ? row.y74_b.toLocaleString() : '-'}</td>
                        <td className="px-2 py-3 text-center text-stone-500">{row.y75 || '-'}</td>
                        <td className="px-2 py-3 text-right text-stone-600">{row.y75_b ? row.y75_b.toLocaleString() : '-'}</td>
                        <td className="px-2 py-3 text-center text-emerald-800 font-extrabold border-l border-stone-200 bg-emerald-50/10">{row.total_p}</td>
                        <td className="px-2 py-3 text-right text-emerald-700 font-extrabold bg-emerald-50/10">{row.total_b.toLocaleString()}</td>
                      </tr>
                    ))}
                    <tr className="bg-stone-100 font-bold border-t-2 border-stone-300">
                      <td className="px-4 py-3 text-stone-950 font-extrabold">รวมทั้งสิ้นในแผน อบจ.</td>
                      <td className="px-2 py-3 text-center text-stone-950">{totalSum.y71}</td>
                      <td className="px-2 py-3 text-right text-stone-950">{totalSum.y71_b.toLocaleString()}</td>
                      <td className="px-2 py-3 text-center text-stone-950">{totalSum.y72}</td>
                      <td className="px-2 py-3 text-right text-stone-950">{totalSum.y72_b.toLocaleString()}</td>
                      <td className="px-2 py-3 text-center text-stone-950">{totalSum.y73}</td>
                      <td className="px-2 py-3 text-right text-stone-950">{totalSum.y73_b.toLocaleString()}</td>
                      <td className="px-2 py-3 text-center text-stone-950">{totalSum.y74}</td>
                      <td className="px-2 py-3 text-right text-stone-950">{totalSum.y74_b.toLocaleString()}</td>
                      <td className="px-2 py-3 text-center text-stone-950">{totalSum.y75}</td>
                      <td className="px-2 py-3 text-right text-stone-950">{totalSum.y75_b.toLocaleString()}</td>
                      <td className="px-2 py-3 text-center text-emerald-900 border-l border-emerald-200 bg-emerald-50">{totalSum.total_p}</td>
                      <td className="px-2 py-3 text-right text-emerald-800 bg-emerald-50">{totalSum.total_b.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detailed Projects listing (ผ.02) */}
            <div className="space-y-6 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 border-l-4 border-emerald-500 pl-3">รายละเอียดโครงงานพัฒนาท้องถิ่น (แบบ ผ.02)</h3>
                  <p className="text-stone-500 text-xs mt-1">รายละเอียดโครงการ วัตถุประสงค์ เป้าหมาย ผลลัพธ์คาดหมาย และหน่วยงานผู้รับผิดชอบตามแผนยุทธศาสตร์</p>
                </div>
                <div className="relative w-full sm:w-64 no-print">
                  <Search className="absolute left-3 top-3 text-stone-400" size={16} />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="ค้นหาโครงการ..."
                    className="w-full rounded-xl border border-stone-200 pl-9 pr-4 py-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-6">
                {filteredProjects.map((proj, index) => {
                  const years = [2571, 2572, 2573, 2574, 2575];
                  const budgetSum = proj.b71 + proj.b72 + proj.b73 + proj.b74 + proj.b75;
                  return (
                    <div key={proj.id} className="bg-stone-50/30 border border-stone-200/75 rounded-3xl p-6 hover:shadow-md transition-all shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200/40 pb-4 mb-4">
                        <div className="space-y-1">
                          <span className="text-[10px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100 font-bold uppercase tracking-wider block w-fit">
                            {proj.issue}
                          </span>
                          <h4 className="text-base font-extrabold text-stone-900 mt-2 font-sans pl-1 leading-snug">
                            {index + 1}. {proj.title}
                          </h4>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-stone-400 block mb-1">รหัสโครงการ อบจ.</span>
                          <code className="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-3 py-1 rounded-lg">
                            {proj.id}
                          </code>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                        <div className="space-y-3">
                          <div>
                            <span className="font-bold text-stone-800 block mb-1">วัตถุประสงค์โครงการ:</span>
                            <p className="text-stone-600 whitespace-pre-line leading-relaxed pl-1">{proj.objective}</p>
                          </div>
                          <div>
                            <span className="font-bold text-stone-800 block mb-1">เป้าหมาย (ผลผลิตของโครงการ):</span>
                            <p className="text-stone-600 leading-relaxed pl-1">{proj.target}</p>
                          </div>
                          <div>
                            <span className="font-bold text-stone-800 block mb-1">ผลที่คาดว่าจะได้รับหลังดำเนินโครงการ:</span>
                            <p className="text-stone-600 leading-relaxed pl-1">{proj.expected}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {/* Financials table inside card */}
                          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 shadow-inner">
                            <span className="font-bold text-stone-800 block mb-3 border-b border-stone-100 pb-2 text-[11px] uppercase tracking-wider text-stone-400">
                              ตารางประมาณการจัดสรรงบประมาณรายปี (บาท)
                            </span>
                            <div className="space-y-2">
                              {[
                                { y: 2571, b: proj.b71 },
                                { y: 2572, b: proj.b72 },
                                { y: 2573, b: proj.b73 },
                                { y: 2574, b: proj.b74 },
                                { y: 2575, b: proj.b75 }
                              ].map((item) => (
                                <div key={item.y} className="flex justify-between items-center text-xs pb-1 border-b border-stone-100 last:border-none last:pb-0">
                                  <span className="font-medium text-stone-500">ปีงบประมาณ พ.ศ. {item.y}</span>
                                  <span className={`font-mono font-bold ${item.b > 0 ? 'text-stone-900' : 'text-stone-400'}`}>
                                    {item.b > 0 ? item.b.toLocaleString() : '-'}
                                  </span>
                                </div>
                              ))}
                              <div className="flex justify-between items-center text-xs pt-3 border-t border-stone-300 font-bold">
                                <span className="text-emerald-800 font-extrabold">มูลค่างบรวม 5 ปี</span>
                                <span className="text-emerald-700 font-extrabold font-mono text-sm">
                                  {budgetSum > 0 ? budgetSum.toLocaleString() : '-'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pl-2">
                            <CheckCircle size={16} className="text-emerald-500" />
                            <div>
                              <span className="text-[10px] text-stone-400 block font-bold uppercase">หน่วยงานรับผิดชอบหลัก</span>
                              <span className="font-bold text-stone-800 text-xs">{proj.owner}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
