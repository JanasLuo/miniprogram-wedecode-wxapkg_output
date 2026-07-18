$gwx19_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_8 || [];
function gz$gwx19_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_8=true;
var x=['./modules/travelmap/pages/writenotice/writenotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/pages/writenotice/writenotice.wxml'] = [$gwx19_XC_8, './modules/travelmap/pages/writenotice/writenotice.wxml'];else __wxAppCode__['modules/travelmap/pages/writenotice/writenotice.wxml'] = $gwx19_XC_8( './modules/travelmap/pages/writenotice/writenotice.wxml' );
	;__wxRoute = "modules/travelmap/pages/writenotice/writenotice";__wxRouteBegin = true;__wxAppCurrentFile__="modules/travelmap/pages/writenotice/writenotice.js";define("modules/travelmap/pages/writenotice/writenotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=e(require("../../logic/TravelAPI"));function e(t){return t&&t.__esModule?t:{default:t}}var n=e(require("../../logic/TravelVendor")).default.logger;Page({data:{content:"",maxNoticeLength:100,contentChanged:!1},oriContent:"",onLoad:function(t){var e=t.travelId,i=t.content;if(e){if(i){var o=decodeURIComponent(i);this.setData({content:o}),this.oriContent=o}this.travelId=e}else n.error({errName:"进入集结公告编辑页时缺少travelId参数",options:t})},input:function(t){var e=t.detail.value,n=e!==this.oriContent;this.setData({content:e,contentChanged:n})},publish:function(){var e=this;if(0!==this.data.content.trim().length)if(this.checkCanPublish()){wx.showLoading({title:"发布中...",mask:!0});var i=this.travelId,o=encodeURIComponent(this.data.content);t.default.updateNotice(i,o).then((function(){wx.hideLoading(),wx.showToast({title:"发布成功",mask:!0,image:"/modules/travelmap/images/success.png"}),setTimeout(wx.navigateBack,1500),e.setPublishTime()})).catch((function(o){wx.hideLoading();var a=o&&o.resData||{},r=t.default.getTravelErrMsgMap()[a.err]||"发布失败";e.showModal(r,(function(){87014!==a.err&&wx.navigateBack()})),n.error({err:o,travelId:i,errName:"发布集结公告失败"})}))}else this.showModal("非常抱歉，操作过于频繁，请稍后再试！");else this.showModal("您输入的有效内容为空，请重新输入。")},getPublishTime:function(){return wx.getStorageSync("publishNoticeTime")||0},setPublishTime:function(){wx.setStorageSync("publishNoticeTime",Date.now())},checkCanPublish:function(){var t=this.getPublishTime();return Date.now()-t>6e4},showModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.showModal({content:t,success:e,title:"提示",showCancel:!1,confirmColor:"#1569f3"})},tmsAutoReport:!0,tmsReportEvents:[{name:"input",type:"bind:input"},{name:"publish",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/travelmap/pages/writenotice/writenotice.js'});require("modules/travelmap/pages/writenotice/writenotice.js");