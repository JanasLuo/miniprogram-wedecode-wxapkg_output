$gwx24_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_17 || [];
function gz$gwx24_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'FC_BOX_NEW']]],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'UNMANNED']]]],[[7],[3,'idCardName']]],[[2,'!=='],[[7],[3,'contactName']],[[7],[3,'idCardName']]]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'FC_BOX_NEW']]],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'UNMANNED']]]],[[7],[3,'idCardName']]],[[7],[3,'onBindMobile']]],[[2,'!=='],[[7],[3,'contactTel']],[[7],[3,'onBindMobile']]]],[[2,'!=='],[[7],[3,'contactPhone']],[[7],[3,'onBindMobile']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_17=true;
var x=['./pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_17_1()
var aNF=_v()
_(r,aNF)
if(_oz(z,0,e,s,gg)){aNF.wxVkey=1
}
aNF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.wxml'] = [$gwx24_XC_17, './pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.wxml'] = $gwx24_XC_17( './pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.wxml' );
	;__wxRoute = "pages/order/sending/order-home/components/veriface-bubble/veriface-bubble";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.js";define("pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../static/libs/wx-app-redux/connect.js"),n=require("../../../../../../constants/common/index.js"),t=require("../../config.js"),r=require("../../../../../../constants/event-tracking/sensors-event/event-name-map.js"),i=require("../../../../../../business/common/sensors.js"),o={properties:{contactName:{type:String,value:""},contactTel:{type:String,value:""},contactPhone:{type:String,value:""},expressType:{type:String,value:""},idCardName:{type:String,value:""},onBindMobile:{type:String,value:""},initialOrderNo:{type:String,value:""}},data:{EXPRESS_TYPE_MAP:n.EXPRESS_TYPE_MAP,tip:""},methods:{alterSendInfo:function(){var e=this.data,o=e.idCardName,a=e.onBindMobile,s=e.initialOrderNo,c=e.contactName,_=e.contactTel,E=e.contactPhone,l=e.expressType,S="",u=n.EXPRESS_TYPE_MAP.FC_BOX_NEW,d=n.EXPRESS_TYPE_MAP.UNMANNED;if(o&&c!==o){if([u,d].includes(l)){S=t.BUBBLE_BACK_FILL_TYPE.FC_NAME;var p={order_no:s,change_content:"一键更改姓名"};(0,i.sensorsTrack)(r.SENSORS_EVENT_NAME.ORDER_FC_RULE_PROMPT_CLICK,p)}wx.showToast({title:"已更改寄件人姓名",icon:"none"})}else if(_!==a&&E!==a){if([u,d].includes(l)){S=t.BUBBLE_BACK_FILL_TYPE.FC_TEL;var P={order_no:s,change_content:"一键更改手机号"};(0,i.sensorsTrack)(r.SENSORS_EVENT_NAME.ORDER_FC_RULE_PROMPT_CLICK,P)}wx.showToast({title:"已更改寄件人手机号",icon:"none"})}this.triggerEvent("alterSendInfo",S)}}};Component((0,e.connectComponent)()(o));
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.js'});require("pages/order/sending/order-home/components/veriface-bubble/veriface-bubble.js");