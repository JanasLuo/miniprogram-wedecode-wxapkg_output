$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'passenger-container'])
Z([[7],[3,'isNew']])
Z([[7],[3,'ticketTypeList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'display']])
Z([3,'selectPassengerType'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]],[1,'selected'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]],[[2,'+'],[1,'border-color:'],[[6],[[7],[3,'colorConfig']],[3,'mainColor']]],[1,'']])
Z([[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]])
Z([3,'train-list'])
Z([[2,'!='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,2]])
Z(z[13])
Z([[2,'!='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,1]])
Z([[6],[[7],[3,'pas']],[3,'fromScan']])
Z([3,'hideNameTips'])
Z([a,[3,'tip-txt '],[[2,'?:'],[[7],[3,'showType']],[1,'active'],[1,'']]])
Z([3,'wrapper'])
Z([[2,'=='],[[7],[3,'showType']],[1,'name']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showType']],[1,'child']],[[7],[3,'childTips']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./pages/bus/passenger/passenger.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var t3F=_n('nav-bar')
_rz(z,t3F,'navbarData',0,e,s,gg)
_(r,t3F)
var e4F=_n('view')
var b5F=_n('view')
_rz(z,b5F,'class',1,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
var o8F=function(c0F,f9F,hAG,gg){
var cCG=_v()
_(hAG,cCG)
if(_oz(z,5,c0F,f9F,gg)){cCG.wxVkey=1
var oDG=_mz(z,'view',['bind:tap',6,'class',1,'data-index',2,'style',3],[],c0F,f9F,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,10,c0F,f9F,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
_(cCG,oDG)
}
cCG.wxXCkey=1
return hAG
}
x7F.wxXCkey=2
_2z(z,3,o8F,e,s,gg,x7F,'item','index','')
var aFG=_n('view')
_rz(z,aFG,'class',11,e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,12,e,s,gg)){tGG.wxVkey=1
}
var eHG=_v()
_(aFG,eHG)
if(_oz(z,13,e,s,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(aFG,bIG)
if(_oz(z,14,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(aFG,oJG)
if(_oz(z,15,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(aFG,xKG)
if(_oz(z,16,e,s,gg)){xKG.wxVkey=1
}
tGG.wxXCkey=1
eHG.wxXCkey=1
bIG.wxXCkey=1
oJG.wxXCkey=1
xKG.wxXCkey=1
_(b5F,aFG)
o6F.wxXCkey=1
_(e4F,b5F)
var oLG=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var fMG=_n('view')
_rz(z,fMG,'class',19,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,20,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,21,e,s,gg)){hOG.wxVkey=1
}
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oLG,fMG)
_(e4F,oLG)
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/passenger/passenger.wxml'] = [$gwx13_XC_2, './pages/bus/passenger/passenger.wxml'];else __wxAppCode__['pages/bus/passenger/passenger.wxml'] = $gwx13_XC_2( './pages/bus/passenger/passenger.wxml' );
	;__wxRoute = "pages/bus/passenger/passenger";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/passenger/passenger.js";define("pages/bus/passenger/passenger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../index.js"),e=a(require("../common/template/passengerModel.js")),i=e.default.PassengerUtil,s={"身份证":1,"护照":2,"回乡证":7,"台胞证":8,"军官证":4},d={1:"姓名不能为空",2:"请填写正确的中文姓名",3:"证件号码不能为空",4:"请输入正确的证件号码",5:"出生满30天且小于16周岁才可以购买儿童票。请填写正确的身份证号",6:"小于6周岁才可以购买携童票。请填写正确的身份证号",7:"请输入正确的FIRST NAME",8:"请输入正确的LAST NAME",9:"FIRST NAME不能为空",10:"LAST NAME不能为空"};function r(a){var t;switch(wx.j("WoG"),function(a){wx.j("1r3");var t="";if(null===a)t="null";else if(void 0===a)t="undefined";else{var e=Object.prototype.toString.call(a),i=e.match(/^\[object (\w+?)\]$/);t=i?i[1].toLowerCase():e}return t}(a)){case"array":t=a.map(r);break;case"object":for(var e in t={},a)a.hasOwnProperty(e)&&(t[e]=r(a[e]));break;case"date":t=new Date(+a);break;default:t=a}return t}var n={takeChild:0,isChild:0,PassengerID:0,cname:"",idcard:{type:1,text:"身份证",CardNo:"",no:""},idcards:[],birth:"1990-10-10"},c={customStyle:"custom",data:{childTicketTips:["1. 身高1.2米-1.5米的儿童，可购买儿童票","2. 身高1.5米以上的儿童，需购买全价票","3. 儿童不能独自乘车，须成人陪同","4. 请根据儿童实际身高购票，检票乘车时会测量身高，若因身身高不符无法进站，我司不承担责任"],takeChildTicketTips:["1. 根据规定，1.2米以下儿童乘车可购买携同票 (不提供座位)，身高1.2米至1.5米的儿童可购买半价儿童票，身高超过1.5米的儿童必须购买全票。","2. 请根据儿童实际身高购票，检票时会有相应的检查限制，不符合规定条件的，车站有权要求用户补购差价，我司不承担因儿童身高与所购车票不符而无法进展的责任。","3.一张全票限购一张儿童票，每位成人旅客携带免费儿童超过一人或要求提供座位的，请按规定购买儿童半价票或者全票。","4.实行携童票主要是控制超载的儿童人数，以免发生意外；如您有携带免票儿童出行计划时，请在网上购票过程中申报，我司不承担您不事前申报所造成的的所携带儿童不能同行的责任。","5.如所购班次免票儿童计划（班车核定载客人数的10%）已用完，请改乘其他班次或购买儿童票。"],pas:{},showType:"",selectedIndex:0,ticketTypeList:[{display:!0,title:"成人票",ticketPrice:0,desc:"有座，成人或身高1.5米以上儿童应购买"},{display:!1,title:"儿童票",ticketPrice:0,desc:"有座，限身高1.5米以下儿童购买"},{display:!1,title:"携童票",ticketPrice:0,desc:"与成人同座，限身高1米2以下儿童购买"}]},inLoading:!1,onLoad:function(a){var e=t.BusShared.pas;this.isNew=void 0===e,e=e||r(n);var i=a.ticketChild,d=a.ticketTakeChild,c=a.childTicketUnitSalePrice,o=a.ticketUnitSalePrice,h=a.showOcr;e.isChild&&1!=i?this.showMsg("不支持儿童票的车次，编辑后乘客类型会自动变为成人票"):e.isTakeChild&&1!=d&&this.showMsg("不支持携童票的车次，编辑后乘客类型会自动变为成人票"),e.isChild=e.isChild&&1==i?1:0,e.isTakeChild=e.isTakeChild&&1==d?1:0,a.ischild&&(e.isChild=1);var p=JSON.parse(decodeURIComponent(a.supportPassengerTypes))||["身份证"],l=p.map((function(a){return wx.j("z3H"),s[a]})),u=e.idcards.filter((function(a){if(wx.j("suL"),l.indexOf(parseInt(a.CardType))>=0)return!0}));l.indexOf(parseInt(e.idcard.type))<0&&(u.length>0?e.idcard=u[0]:e.idcard={type:1,text:"身份证",CardNo:"",no:""});var f=this.data.ticketTypeList;f[0].ticketPrice=o,1==i&&(f[1].display=!0,f[1].ticketPrice=c),1==d&&(f[2].display=!0,f[2].ticketPrice=0);var w=0;e.isChild&&1==i&&(w=1),e.isTakeChild&&1==d&&(w=2),this.setData({pas:e,ticketChild:1==i,ticketTakeChild:1==d,supportPassengerTypes:p,childTicketUnitSalePrice:c,ticketUnitSalePrice:o,ticketTypeList:f,selectedIndex:w,isNew:this.isNew}),1==h&&this.scanCard()},scanCard:function(){var a=this;wx.j("bdW"),t.cwx.component.ocr({bizType:"BUS",title:"证件识别"},(function(t){wx.j("Q73"),console.log("ocr result",t),t&&t.idCardNo&&(a.data.pas.idcard.no=t.idCardNo.toUpperCase(),a.data.pas.idcard.CardNo=t.idCardNo.toUpperCase(),a.data.pas.cname=t.name,a.data.pas.fromScan=!0,a.setData({pas:a.data.pas}),a.showToast({icon:"none",message:"识别成功, 请确认信息后保存"}))}))},showNameTips:function(){wx.j("GLU"),this.setData({showType:"name"})},hideNameTips:function(){wx.j("a7P"),this.setData({showType:""})},showChildTips:function(){var a=this;wx.j("ZbV"),this.data.childTips?this.setData({showType:"child"}):(this.showLoading(),t.Pservice.getChildTicketDescription().then((function(t){wx.j("IbG"),console.log(t),a.hideLoading();var e=t.return;a.setData({childTips:e,showType:"child"})})).catch((function(t){wx.j("lST"),a.hideLoading(),console.log(t)})))},selectPassengerType:function(a){wx.j("d0r");var t=a.currentTarget.dataset.index;this.setData({selectedIndex:t,"pas.isChild":t>=1?1:0,"pas.isTakeChild":t>=2?1:0})},showCardType:function(){wx.j("xnZ");var a=this,e=this.data.pas.idcards;1!=this.data.supportPassengerTypes.length&&wx.showActionSheet({itemList:this.data.supportPassengerTypes,success:function(i){if(wx.j("YQJ"),1!=i.cancel){i.tapIndex||i.tapIndex;var d=Object.keys(s)[i.tapIndex],r=s[d];if(!a.isNew){var n=t._.find(e,(function(a){return wx.j("DgI"),a.CardType==r}));if(n)return void a.setData({"pas.idcard":n})}var c={CardType:r,type:r,text:d,no:"",CardNo:""};a.setData({"pas.idcard":c})}}})},blurName:function(a){wx.j("RAa"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},inputFirstName:function(a){wx.j("xnx"),this.data.pas.ENFirstName=a.detail.value,this.setData({pas:this.data.pas})},inputNextFirst:function(a){wx.j("hGT"),this.data.pas.ENFirstName=a.detail.value,this.setData({pas:this.data.pas})},inputLastName:function(a){wx.j("9QP"),this.data.pas.ENLastName=a.detail.value,this.setData({pas:this.data.pas})},inputNextLast:function(a){wx.j("441"),this.data.pas.ENLastName=a.detail.value,this.setData({pas:this.data.pas})},inputName:function(a){wx.j("UGq"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},inputNext:function(a){wx.j("4oJ"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},blurCardNum:function(a){wx.j("9Cy"),console.log(a.detail.value),this.data.pas.idcard.no=a.detail.value.toUpperCase(),this.data.pas.idcard.CardNo=a.detail.value.toUpperCase(),18==a.detail.value.length&&wx.hideKeyboard(),this.setData({pas:this.data.pas})},inputCardNum:function(a){wx.j("rcp"),console.log(a.detail.value),a.detail.value.indexOf("*")>0&&!this.data.didEditPas?(this.data.pas.idcard.no="",this.data.pas.idcard.CardNo=""):(this.data.pas.idcard.no=a.detail.value.toUpperCase(),this.data.pas.idcard.CardNo=a.detail.value.toUpperCase()),18==a.detail.value.length&&wx.hideKeyboard(),this.setData({pas:this.data.pas,didEditPas:!0})},onTouchButton:function(a){wx.j("haR"),this.setData({focusCardNum:!1})},birthChange:function(a){wx.j("jmM");var t=a.detail.value;this.setData({"pas.birth":t})},submit:function(){wx.j("6g9");try{var a=this.validateInput();if(0!=a)return this.showMsg(d[a]||"乘客信息未保存"),void this.ubtTrace(100983,{errorCode:a});this.submitPasInfo()}catch(a){this.ubtTrace(100984,{errorMsg:"提交乘客 js报错"})}},validateInput:function(){wx.j("4VV");var a=this.data.pas,t=0;if(0!=(t=this.isOnlyCName()&&this.checkCName()))return t;if(0!=(t=2==a.idcard.type&&this.checkEName()))return t;if(0!=(t=this.checkIdCard()))return t;if(1==a.idcard.type){var e=(a.idcard.CardNo||"").replace(/^\d{6}(\d{4})(\d{2})(\d{2}).+$/,"$1-$2-$3");this.setData({"pas.birth":e})}return 0!=(t=this.checkBirth())?t:0},checkCName:function(){wx.j("g7U");var a=this.data.pas.cname;if(/[a-zA-Z0-9^.$()¦*+?]/.test(a))return 2;return(a=a.replace(/[^\u4e00-\u9fa5]/gi,""))?/^[\u4e00-\u9fa5]+[\u4e00-\u9fa5]{1,14}$/.test(a)?0:2:1},checkEName:function(){wx.j("baj");var a=/^[a-zA-Z]+$/i;return this.data.pas.ENFirstName?a.test(this.data.pas.ENFirstName)?this.data.pas.ENLastName?a.test(this.data.pas.ENLastName)?0:8:10:7:9},isOnlyCName:function(){return wx.j("VcD"),1==parseInt(this.data.pas.idcard.type)},checkIdCard:function(){wx.j("NEi");var a=this.data.pas,t=a.idcard.CardType||a.idcard.type,e=a.idcard.CardNo;if(!e)return 3;if(1==t){if(18!=e.length||!i.isIdCard(e))return 4}else if(2==t&&!/^[a-z0-9]{6,20}$/i.test(e))return 4;return 0},checkBirth:function(){wx.j("4EV");var a,e=this.data.pas,i=e.birth;if(1!=(e.idcard.CardType||e.idcard.type))return 0;if(t.cDate.parse(i).getTime()>(new Date).getTime())return 4;if(this.data.pas.isTakeChild&&((a=((new Date).getTime()-t.cDate.parse(i).getTime())/864e5)>2190||a<30))return 6;if(this.data.pas.isChild&&((a=((new Date).getTime()-t.cDate.parse(i).getTime())/864e5)>5840||a<30))return 5;return 0},showChildDialog:function(a){var e=this;wx.j("TWc"),this.hideLoading();var i=function(){wx.j("ol4"),e.inLoading=!1};t.cwx.showModal({title:"儿童监护人确认",content:a,confirmText:"继续保存",cancelText:"暂缓",success:function(a){wx.j("mwQ"),a.confirm?(console.log("继续保存"),wx.j("2yb"),i(),e.submitPasInfo(!0)):a.cancel&&(console.log("暂缓"),i())}})},submitPasInfo:function(a){var i=this;if(wx.j("4XI"),!this.inLoading){this.inLoading=!0;var s=this.data.pas;s.ptypeText=s.isTakeChild?" 携童票 ":s.isChild?" 儿童票 ":" 成人票 ",s.PassengerType=s.isTakeChild?"X":s.isChild?"C":"A",s.cname=s.cname.replace(/[^\u4e00-\u9fa5]/gi,""),s.EName=s.ENFirstName+" "+s.ENLastName,s.firstname=s.ENFirstName,s.lastname=s.ENLastName,s.name=2==s.idcard.type?s.EName||s.cname:s.cname||s.EName,s.idcards.findIndex((function(a){return wx.j("KSH"),a.CardType==s.idcard.CardType}))<0&&s.idcards.push(s.idcard),t.BusShared.newBusPassenger=s;var d=this,r=function(a){var s,r;wx.j("udz"),a&&1===a.code?(s="保存乘客信息成功！",r="success"):(s="保存乘客信息失败！",r="error"),d.hideLoading(),i.inLoading=!1,i.showToast({message:s,icon:r},(function(){wx.j("0iX"),t.cwx.navigateBack(),e.default.PassengerData.setNeedUpdate()}))};d.showLoading("正在保存乘客信息..."),e.default.UpdatePassenger({passenger:s,isNew:this.isNew,confirmedChild:a},(function(a){wx.j("zXX"),a&&1===a.code?(console.log(a),r.call(d,a)):(r.call(d),d.ubtTrace(100871,{postData:{passenger:s,isNew:this.isNew},returnData:a}||{msg:"数据错误"}))}),(function(a){wx.j("QQh"),0===a.code?a.confirmedChild&&d.showChildDialog(a.message):(r.call(d),d.ubtTrace(100871,a))}))}},onReady:function(){var a=this.data.pas.PassengerID?"编辑乘客":"新增乘客";t.cwx.setNavigationBarTitle({title:a})}};(0,t.CPage)(c);
},{isPage:true,isComponent:true,currentFile:'pages/bus/passenger/passenger.js'});require("pages/bus/passenger/passenger.js");