$gwx11_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_31 || [];
function gz$gwx11_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([3,'page-container'])
Z([3,'onRedEnvelopesCallback'])
Z([3,'redEnvelopes'])
Z([3,'signIn'])
Z([3,'onTaskCallback'])
Z([3,'task'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[6],[[7],[3,'errorInfo']],[3,'visible']])
Z([[7],[3,'subsGuider']])
Z([3,'onCloseSignResult'])
Z([[6],[[7],[3,'dialog']],[3,'signDialogShow']])
Z(z[14])
Z(z[13])
Z([3,'signDialog'])
Z([3,'VideoMission'])
Z([[6],[[7],[3,'dialog']],[3,'signData']])
Z([3,'onCloseExchangeSuccess'])
Z([3,'center'])
Z([[7],[3,'popupExchangeSuccessShow']])
Z(z[22])
Z(z[20])
Z([[7],[3,'popupRedPacketInfo']])
Z([3,'onCloseExchangeFail'])
Z(z[21])
Z([[7],[3,'popupExchangeFailShow']])
Z(z[28])
Z(z[26])
Z([[7],[3,'popupFailInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_31=true;
var x=['./pages/video_channel/interact-task/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_31_1()
var xWI=e_[x[0]].i
_ai(xWI,x[1],e_,x[0],1,1)
_ai(xWI,x[2],e_,x[0],2,2)
var oXI=_n('view')
_rz(z,oXI,'class',0,e,s,gg)
var fYI=_n('rule-reward')
_(oXI,fYI)
var cZI=_n('view')
_rz(z,cZI,'class',1,e,s,gg)
var h1I=_mz(z,'red-envelopes',['bind:callback',2,'id',1],[],e,s,gg)
_(cZI,h1I)
var o2I=_n('sign-in')
_rz(z,o2I,'id',4,e,s,gg)
_(cZI,o2I)
var c3I=_mz(z,'task',['bind:callback',5,'id',1],[],e,s,gg)
_(cZI,c3I)
_(oXI,cZI)
_(r,oXI)
var o4I=_v()
_(r,o4I)
var l5I=_oz(z,8,e,s,gg)
var a6I=_gd(x[0],l5I,e_,d_)
if(a6I){
var t7I=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
o4I.wxXCkey=3
a6I(t7I,t7I,o4I,gg)
gg.f=cur_globalf
}
else _w(l5I,x[0],14,14)
var e8I=_v()
_(r,e8I)
var b9I=_oz(z,10,e,s,gg)
var o0I=_gd(x[0],b9I,e_,d_)
if(o0I){
var xAJ=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
e8I.wxXCkey=3
o0I(xAJ,xAJ,e8I,gg)
gg.f=cur_globalf
}
else _w(b9I,x[0],15,14)
var oBJ=_n('custom-toast')
_rz(z,oBJ,'visible',11,e,s,gg)
_(r,oBJ)
var fCJ=_n('subscribe-guider')
_rz(z,fCJ,'props',12,e,s,gg)
_(r,fCJ)
var cDJ=_mz(z,'popup',['bindclose',13,'show',1],[],e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,15,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'sign-dialog',['bindclose',16,'id',1,'pageId',2,'signData',3],[],e,s,gg)
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
_(r,cDJ)
var cGJ=_mz(z,'popup',['bindclose',20,'positionType',1,'show',2],[],e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,23,e,s,gg)){oHJ.wxVkey=1
var lIJ=_mz(z,'exchange-success',['bindclose',24,'redInfo',1],[],e,s,gg)
_(oHJ,lIJ)
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(r,cGJ)
var aJJ=_mz(z,'popup',['bindclose',26,'positionType',1,'show',2],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,29,e,s,gg)){tKJ.wxVkey=1
var eLJ=_mz(z,'fail-common',['bindclose',30,'failInfo',1],[],e,s,gg)
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(r,aJJ)
xWI.pop()
xWI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = [$gwx11_XC_31, './pages/video_channel/interact-task/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = $gwx11_XC_31( './pages/video_channel/interact-task/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/index.js";define("pages/video_channel/interact-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}(require("./popup")),n=require("../common/log");new e.JDPage({el:"#VideoChannelInteractTask",data:{errorInfo:{visible:!1,message:""}},onReady:function(){this._initPage()},onRedEnvelopesCallback:function(e){var o=e.detail,n=o.type,i=o.data;"error"===n&&this._setErrorInfo(i.message)},onTaskCallback:function(e){var o=e.detail,n=o.type,i=o.data;"initPage"==n&&this._initPage(),"error"==n&&this._setErrorInfo(i.message)},_initPage:function(){this.selectComponent("#redEnvelopes").initComponent(),this.selectComponent("#task").initComponent()},_setErrorInfo:function(e){this.setData({errorInfo:{visible:!0,message:e}})},onCloseExchangeSuccess:function(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).detail;(e=void 0===e?{}:e).reportFlag&&n.ZwReport.click({eid:"W_jdgwxcx_VideoMission_ExchangeSuccess",pageId:"W_jdgwxcx_VideoMission",eparam:{}}),o.hide({exchangeSuccessShow:!1})},onCloseExchangeFail:function(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).detail,i=(e=void 0===e?{}:e).reportFlag,t=e.failInfo,a=void 0===t?{}:t;i&&n.ZwReport.click({eid:a.eventId,pageId:"W_jdgwxcx_VideoMission",eparam:{}}),o.hide({exchangeFailShow:!1})},onCloseSignResult:function(){try{var e=this.selectComponent("#signDialog");e&&e.handleNextDayClick()}catch(e){console.log(e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/video_channel/interact-task/index.js'});require("pages/video_channel/interact-task/index.js");