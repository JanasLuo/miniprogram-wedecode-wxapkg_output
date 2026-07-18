$gwx19_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_5 || [];
function gz$gwx19_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container selecttone'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'toneList']])
Z([3,'id'])
Z([3,'chooseItem'])
Z([3,'selecttone-list__item'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[7],[3,'currTone']],[[6],[[7],[3,'item']],[3,'value']]])
Z([[7],[3,'showItemRadio']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_5=true;
var x=['./modules/tts/pages/selecttone/selecttone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_5_1()
var f7=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'view',['bindtap',6,'class',1,'data-value',2],[],cAB,o0,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,9,cAB,o0,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var eFB=_v()
_(tEB,eFB)
if(_oz(z,10,cAB,o0,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
_(oBB,aDB)
return oBB
}
c8.wxXCkey=2
_2z(z,4,h9,e,s,gg,c8,'item','index','id')
_(r,f7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = [$gwx19_XC_5, './modules/tts/pages/selecttone/selecttone.wxml'];else __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = $gwx19_XC_5( './modules/tts/pages/selecttone/selecttone.wxml' );
	;__wxRoute = "modules/tts/pages/selecttone/selecttone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/selecttone/selecttone.js";define("modules/tts/pages/selecttone/selecttone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var r={boy:1,man:3,girl:0,woman:2};Page({data:{toneList:[{id:0,value:"woman",label:"女声",bgName:"bg-vwomen.png",bgActive:"bg-vwomen_active.png"},{id:1,value:"man",label:"男声",bgName:"bg-vmen.png",bgActive:"bg-vmen_active.png"},{id:2,value:"boy",label:"童声男",bgName:"bg-vboy.png",bgActive:"bg-vboy_active.png"},{id:3,value:"girl",label:"童声女",bgName:"bg-vgirl.png",bgActive:"bg-vgirl_active.png"}],wecarId:"",currTone:"",showItemRadio:!1},onLoad:function(e){this.setData({wecarId:e.wecarId})},chooseItem:function(e){this.setData({currTone:e.currentTarget.dataset.value})},setItemRadio:function(){this.setData({showItemRadio:!0})},gotoNextPage:function(){var n=this;return t(e.default.mark((function t(){var o,c,i,s,g,u,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n.data.currTone){e.next=5;break}wx.showToast({title:"请选择音色",icon:"none"}),e.next=12;break;case 5:return e.next=7,a.default.createTask(+r[n.data.currTone],n.data.wecarId,"https://xxxxx.xxxx.xxx").then((function(e){return e}));case 7:o=e.sent,c=o.resData,i=c.payload,s=i.response,g=s.taskid,u=s.create_status,d=s.msg,0==+u?(wx.getStorageSync("ttsRecording")&&wx.removeStorageSync("ttsRecording"),wx.navigateTo({url:"/modules/tts/pages/recordtips/recordtips?taskId=".concat(g,"&toneValue=").concat(n.data.currTone)})):wx.showToast({title:d||"创建失败，请稍后重试!",icon:"none"});case 12:e.next=17;break;case 14:throw e.prev=14,e.t0=e.catch(0),new Error(e.t0);case 17:case"end":return e.stop()}}),t,null,[[0,14]])})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"chooseItem",type:"bind:tap"},{name:"setItemRadio",type:"bind:load"},{name:"gotoNextPage",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/selecttone/selecttone.js'});require("modules/tts/pages/selecttone/selecttone.js");