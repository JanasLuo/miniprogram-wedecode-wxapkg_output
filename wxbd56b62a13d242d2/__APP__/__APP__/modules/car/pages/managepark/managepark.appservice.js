$gwx_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_66 || [];
function gz$gwx_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'head'])
Z([[2,'||'],[[7],[3,'brandName']],[[7],[3,'seriesName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_66=true;
var x=['./modules/car/pages/managepark/managepark.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_66_1()
var cJY=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var hKY=_v()
_(cJY,hKY)
if(_oz(z,2,e,s,gg)){hKY.wxVkey=1
}
hKY.wxXCkey=1
_(r,cJY)
var oLY=_n('protocol-modal')
_(r,oLY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/managepark/managepark.wxml'] = [$gwx_XC_66, './modules/car/pages/managepark/managepark.wxml'];else __wxAppCode__['modules/car/pages/managepark/managepark.wxml'] = $gwx_XC_66( './modules/car/pages/managepark/managepark.wxml' );
	;__wxRoute = "modules/car/pages/managepark/managepark";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/managepark/managepark.js";define("modules/car/pages/managepark/managepark.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("./logic/Gateway"))&&e.__esModule?e:{default:e};var a=getApp({allowDefault:!0}),o=a.tms.getLogManager();Page({data:{brandName:"",seriesName:"",plate:"",serviceOpen:!0,parkEnterNotice:!1},wecarId:"",onLoad:function(e){var n=this,r=e.brandName,i=e.seriesName,c=e.plate,s=e.wecarId;this.setData({brandName:r,seriesName:i,plate:a.tms.formatPlate(c)}),this.wecarId=s,s?(wx.showLoading({mask:!0}),t.default.fetchUserCarConf(s,"parkEnterNotice").then((function(e){var t;setTimeout(wx.hideLoading,500),n.setData({parkEnterNotice:"1"===(null==e||null===(t=e.resData)||void 0===t?void 0:t.parkEnterNotice)})})).catch((function(e){wx.showToast({title:"同步数据失败",icon:"none"}),o.error("获取停车进出场通知开关错误：".concat(JSON.stringify(e)))}))):(wx.showToast({title:"参数不完整",icon:"none"}),o.error("wecarId参数为空"))},closeService:function(){var e=this;wx.showModal({title:"服务关闭提示",content:"您即将关闭车辆".concat(this.data.plate,"的智慧停车服务"),confirmColor:"#1569f3",success:function(a){a.confirm?(wx.showLoading({title:"关闭中",mask:!0}),t.default.closeParkService(e.wecarId).then((function(){wx.showToast({title:"关闭成功",icon:"none"}),setTimeout(wx.navigateBack,2e3)})).catch((function(t){wx.hideLoading(),e.setData({serviceOpen:!0});var a=(t||{}).errMsg;wx.showModal({title:"关闭服务失败",content:a||"未知原因",showCancel:!1,confirmColor:"#1569f3",confirmText:"好的"}),o.error("关闭服务失败，".concat(JSON.stringify(t)))}))):e.setData({serviceOpen:!0})}})},toggleParkEnterNotice:function(e){var a=this,n=e.detail.value;t.default.updateUserCarConf(this.wecarId,"parkEnterNotice",n?"1":"0").catch((function(e){wx.showToast({title:"修改失败",icon:"none"}),e&&o.error("修改停车进出场通知开关失败，".concat(JSON.stringify(e))),a.setData({parkEnterNotice:!n})}))},tmsAutoReport:!0,tmsReportEvents:[{name:"closeService",type:"bind:change"},{name:"toggleParkEnterNotice",type:"bind:change"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/managepark/managepark.js'});require("modules/car/pages/managepark/managepark.js");