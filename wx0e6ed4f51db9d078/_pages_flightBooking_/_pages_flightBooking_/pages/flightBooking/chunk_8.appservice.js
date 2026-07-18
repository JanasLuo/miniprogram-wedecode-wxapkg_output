$gwx53_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_8 || [];
function gz$gwx53_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_8=true;
var x=['./pages/flightBooking/pages/shareCompletePsg/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_8_1()
var oNB=e_[x[0]].i
_ai(oNB,x[1],e_,x[0],1,1)
var cOB=_v()
_(r,cOB)
var oPB=_oz(z,1,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],2,14)
oNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flightBooking/pages/shareCompletePsg/index.wxml'] = [$gwx53_XC_8, './pages/flightBooking/pages/shareCompletePsg/index.wxml'];else __wxAppCode__['pages/flightBooking/pages/shareCompletePsg/index.wxml'] = $gwx53_XC_8( './pages/flightBooking/pages/shareCompletePsg/index.wxml' );
	;__wxRoute = "pages/flightBooking/pages/shareCompletePsg/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flightBooking/pages/shareCompletePsg/index.js";define("pages/flightBooking/pages/shareCompletePsg/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[9877],{83881:function(e,s,n){var t=n(32180),c=n(68104),i=n(17311),a=n(66233),l=n(45023),o=n(90201),r=n(12809),m=n(45809),u=n(3610),d=n(51482),p=n(298),x=n(47130),h=n(80425),g=n(35448),j=n(25651),w=new g.Z({name:"FLIGHT_SCHEDULE",needLogin:!0,mini:"/pages/flightschedule/pages/detail/detail",h5:function(){return wx.j("qf3"),((0,p.Z)((0,p.Z)({},h.AA.common),{},{fat:"https://m.fat35.qa.nt.ctripcorp.com"})[(0,x.i)()]||h.AA.common.prd)+"/webapp/flight/schedule/detail.html"},target:{mini:j.t.mini,h5:j.t.h5}},{prefix:""}),f=n(13374),N=n(67316),X=n(43752),_=n(98180),V="complete-module_Xu1gu",T="complete-module_FzFjN",v="complete-module_epbMe",y="complete-module_g7UMn",I="complete-module_iVWMl",q="complete-module_fHUPD",C="complete-module_ff7jL",b="complete-module_mgdbO",A="complete-module_TE0_f",D="complete-module_iObPT",Z="complete-module_bejLH",P="complete-module_s6iF1",k="complete-module_ANt5t",M="complete-module_vjI20",O="complete-module_PetVY",S="complete-module__Yeeg",F="complete-module_L_Ith",L="complete-module_NJ7DD",Y="complete-module_kqpHn",E="complete-module_SSNd5",B="complete-module_uOmiI",H="complete-module_tIxGP",U="complete-module_dUJIi",G="complete-module_7eWSK",J=n(2269),R=function(e){wx.j("TXe");var s=e.regionType,n="INTERNATIONAL"===(void 0===s?"DOMESTIC":s)?f.sk:f.e$,t=(0,o.useMemo)((function(){return wx.j("hz9"),_.Z.complete.data.flights.map((function(e){return wx.j("FYz"),e.newDate=e.date.substring(0,e.date.indexOf("周")),e.segments=e.segments.map((function(e){return wx.j("P6c"),e.newAirline=e.airline.replace(/[\u4e00-\u9fa5]/g,""),e})),e}))}),[]),i=(0,o.useMemo)((function(){return _.Z.complete.data.passengers}),[]),a=(0,o.useMemo)((function(){return _.Z.complete.data.jumpNew}),[]),p=(0,o.useMemo)((function(){return _.Z.complete.data.urlParms}),[]),x=(0,u.Sl)("useNewSharePsg");(0,o.useEffect)((function(){wx.j("owB"),(0,X.jq)("old_share_complete_passenger_page")}),[]);var h=(0,o.useCallback)((function(){wx.j("dOk");var e=t[0].segments[0].airline.replace(/[\u4e00-\u9fa5]/g,""),s=t[0].segments[0].ddate,n=(0,m.Z)(s).format("YYYY-MM-DD"),c=t[0].segments[0].departureAirportCode,i=t[0].segments[0].arrivalAirportCode;w.jump({origin:"106",flightNo:e,queryDate:n,dcode:c,acode:i}),(0,X.jq)("c_flightschedule_click")}),[t]),g=function(e){wx.j("U0a"),(0,N.gB)({url:"/pages/flight/pages/sharePassenger/editNew?parms=".concat(encodeURIComponent(JSON.stringify(e)))})},j=(0,c.getSystemInfo)().statusBarHeight;return(0,J.jsxs)(c.XView,{className:V,children:[(0,J.jsx)(c.XView,{style:{height:j+"px"}}),(0,J.jsxs)(o.Fragment,{children:[(0,J.jsxs)(c.XView,{className:T,children:[(0,J.jsx)(c.XView,{className:y,onClick:function(){wx.j("tyx"),d.pW.jump({type:"reLaunch"})},children:(0,J.jsx)(c.XImage,{src:"https://pages.c-ctrip.com/flight_h5/tinyapp/icons/components/wx_ico_home_w.svg",mode:"aspectFit",className:I})}),(0,J.jsx)(c.XView,{className:"share-logo",children:(0,J.jsx)(c.XImage,{className:v,src:"https://pages.c-ctrip.com/flight_h5/tinyapp/share-edit-ctrip-logo.png"})})]}),(0,J.jsxs)(c.XView,{className:q,children:[(0,J.jsx)(c.XImage,{className:"success-svg",src:"https://pages.c-ctrip.com/flight_h5/tinyapp/shareEditPsgComplete-success.svg"}),(0,J.jsx)(c.XView,{className:C,children:"提交成功"}),(0,J.jsx)(c.XView,{className:b,children:"好友将会看到你填写的以下信息"})]})]}),(0,J.jsx)(o.Fragment,{children:(null==i?void 0:i.length)&&(0,J.jsxs)(c.XView,{className:A,children:[(0,J.jsx)(c.XView,{className:D,children:(null==i?void 0:i.length)>3?(0,J.jsx)(r.Z,{scrollY:!0,className:k,children:null==i?void 0:i.map((function(e,s){wx.j("vaO");var t=e.document&&e.document.type&&n[e.document.type].cardName||"证件号";return(0,J.jsx)(c.XView,{className:(0,c.cls)(M,(0,l.Z)({},Y,s!==i.length-1)),children:(0,J.jsxs)(c.XView,{className:O,children:[(0,J.jsx)(c.XView,{className:S,children:e.name.chineseName?e.name.chineseName:e.name.surName+"/"+e.name.givenName}),(0,J.jsxs)(c.XView,{className:F,children:[(0,J.jsx)(c.XText,{children:t}),(0,J.jsx)(c.XText,{children:" "}),(0,J.jsx)(c.XText,{children:e.document.no})]}),a||s!==i.length-1?(0,J.jsx)(c.XView,{className:L}):null]})},e.ID)}))}):(0,J.jsx)(c.XView,{children:null==i?void 0:i.map((function(e,s){wx.j("JVI");var t=e.document&&e.document.type&&n[e.document.type].cardName||"证件号";return(0,J.jsx)(c.XView,{className:(0,c.cls)(M,(0,l.Z)({},Y,a)),children:(0,J.jsxs)(c.XView,{className:O,children:[(0,J.jsx)(c.XView,{className:S,children:e.name.chineseName?e.name.chineseName:e.name.surName+"/"+e.name.givenName}),(0,J.jsxs)(c.XView,{className:F,children:[(0,J.jsx)(c.XText,{children:t}),(0,J.jsx)(c.XText,{children:" "}),(0,J.jsx)(c.XText,{children:e.document.no})]}),a||s!==i.length-1?(0,J.jsx)(c.XView,{className:L}):null]})},"".concat(e.ID,"_").concat(s))}))})}),a&&x?(0,J.jsx)(c.XView,{className:(0,c.cls)((0,l.Z)({},P,i.length>3)),onClick:function(){wx.j("sp4"),g(p)},children:(0,J.jsxs)(c.XText,{className:Z,children:["信息有误/想添加其他乘机人？点此",(0,J.jsx)(c.XText,{children:" "}),(0,J.jsxs)(c.XText,{className:Z,style:{color:"#0086F6"},children:["新增乘机人",(0,J.jsx)(c.XText,{children:" "}),(0,J.jsx)(c.IconArrowRight,{})]})]})}):null]})}),(0,J.jsx)(o.Fragment,{children:t&&t.length&&(0,J.jsxs)(c.XView,{className:E,children:[(0,J.jsxs)(c.XView,{className:B,children:[(0,J.jsx)(c.XView,{className:H,children:"点击航班动态，查看您的航班信息哦！"}),t.map((function(e,s){return wx.j("qiL"),(0,J.jsx)(c.XView,{className:"finfo",children:e.segments.map((function(s){return wx.j("NMA"),(0,J.jsx)(c.XView,{className:"segment",children:(0,J.jsx)(c.XView,{className:U,children:(s.date||e.newDate)+" "+s.newAirline+" "+s.departureCityName+"-"+s.arrivalCityName})},s.airline)}))},"".concat(e.duration,"_").concat(s))}))]}),(0,J.jsx)(c.XView,{className:G,onClick:h,children:"航班动态"})]})}),(0,J.jsx)(c.XView,{style:{height:"100px"}})]})},z=(0,a.Z)({pageId:i.u})((function(){wx.j("TV2");var e=(0,c.useRouter)().params;return(0,J.jsx)(R,{regionType:e.regionType})}));Page((0,t.createPageConfig)(z,"pages/flightBooking/pages/shareCompletePsg/index",{root:{cn:[]}},{navigationBarTitleText:"携程机票",navigationBarTextStyle:"black",navigationStyle:"custom",usingComponents:{cimage:"/cwx/component/cimage/cimage"}}||{}))},95043:function(e){e.exports=require("../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6011,2107,1216,8592],(function(){return s=83881,e(e.s=s);var s})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flightBooking/pages/shareCompletePsg/index.js'});require("pages/flightBooking/pages/shareCompletePsg/index.js");