$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'faq-cont'])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'id']],[1,'wecar0911']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./modules/me/pages/faq/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var oZF=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,2,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/faq/detail.wxml'] = [$gwx8_XC_14, './modules/me/pages/faq/detail.wxml'];else __wxAppCode__['modules/me/pages/faq/detail.wxml'] = $gwx8_XC_14( './modules/me/pages/faq/detail.wxml' );
	;__wxRoute = "modules/me/pages/faq/detail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/faq/detail.js";define("modules/me/pages/faq/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./logic/main"));function n(e){return e&&e.__esModule?e:{default:e}}var i=getApp({allowDefault:!0}).tms.getLogManager();Page({data:{detail:null},onLoad:function(n){var i=this;return t(e.default.mark((function t(){var o,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=n.id,l=a.default.fetchDetail(o),i.setData({detail:l});case 3:case"end":return e.stop()}}),t)})))()},goFeedback:function(){a.default.report({27:"I011"})},loadfile:function(){wx.showLoading({title:"下载中..."});var e=wx.env.USER_DATA_PATH;wx.downloadFile({url:"https://moss.tai.qq.com/src/mycar/aiquting/file/BillingStatementSample.pdf",filePath:e+"/爱趣听-开票声明样本.pdf",success:function(e){wx.hideLoading();var t=e.filePath||e.tempFilePath;wx.openDocument({filePath:t,fileType:"pdf",showMenu:!0,success:function(e){i.log("打开文档成功",e)},fail:function(e){i.log("打开文件失败",e),wx.showToast({icon:"none",title:"打开文件失败"})}})},fail:function(e){wx.hideLoading(),i.log("fail",e),wx.showToast({icon:"none",title:"下载文件失败"})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"loadfile",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/faq/detail.js'});require("modules/me/pages/faq/detail.js");