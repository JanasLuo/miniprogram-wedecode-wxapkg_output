$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareImage'])
Z([[7],[3,'pintData']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./sub-restaurant/goods-share/goods-share.wxml','../../pages/base-component/alert.wxml','../../pages/base-component/confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var xC=_n('view')
var oD=e_[x[0]].j
var fE=_mz(z,'share-circle-canvas',['bind:setShareImage',0,'pintData',1],[],e,s,gg)
_(xC,fE)
_ic(x[1],e_,x[0],e,s,xC,gg);
_ic(x[2],e_,x[0],e,s,xC,gg);
oD.pop()
oD.pop()
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/goods-share/goods-share.wxml'] = [$gwx14_XC_0, './sub-restaurant/goods-share/goods-share.wxml'];else __wxAppCode__['sub-restaurant/goods-share/goods-share.wxml'] = $gwx14_XC_0( './sub-restaurant/goods-share/goods-share.wxml' );
	;__wxRoute = "sub-restaurant/goods-share/goods-share";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/goods-share/goods-share.js";define("sub-restaurant/goods-share/goods-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../adapter/index.js"),s=e(require("../../pages/component_base.js")),o=require("../../api/index.js");require("../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[s.default],properties:{},data:{shareImage:"",pintData:{}},methods:{setShareImage:function(e){this.setData({shareImage:e.detail.src})},saveImageToPhotos:function(e){var t=this;wx.saveImageToPhotosAlbum({filePath:e,success:function(){t.alert({title:"图片保存成功",message:"你可以从手机相册把图片分享到朋友圈",textOK:"我知道了"})},fail:function(e){console.error("error",e)}})},saveImage:function(){var e=this.data.shareImage,t=this;wx.authorize({_mt:{sceneToken:"dj-f233f8ef668dc439"},scope:"scope.writePhotosAlbum",success:function(){t.saveImageToPhotos(e)},fail:function(r){if(r.errMsg&&-1!==r.errMsg.indexOf("auth")){var a=wx.openSetting;a?t.confirm({message:"为了保存图片分享到朋友圈闪购需要您的相册权限",textOK:"去开启",ok:function(){a({success:function(r){r.authSetting["scope.writePhotosAlbum"]&&t.saveImageToPhotos(e)}})},cancel:function(){t.alert({message:"检测到您没打开美团闪购的保存到相册权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开保存到相册权限"})}}):t.alert({message:"检测到您没打开美团闪购的保存到相册权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开保存到相册权限"})}}})},onLoad:function(e){var s=this;return r(t().mark((function r(){var n,i,c,u,m,p,d,h,f,l,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.poiId,i=e.poi_id_str,c=e.spuId,u=e.activityId,m=e.batchId,p=(0,a.getStore)().getState(),d=p.user.user_id,t.prev=2,t.next=5,(0,o.merchanttoolQrcode)({poiId:n,poi_id_str:i,spuId:c,activityId:u,batchId:m,shareUserId:d||0});case 5:h=t.sent,f=h.poiCommonSummaryVO,l=h.productInfoBaseVo,g=h.qrCodeImg,s.setData({pintData:{poiCommonSummaryVO:f,productInfoBaseVo:l,qrCodeImg:g}}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(2),console.error("errerr",t.t0);case 15:case"end":return t.stop()}}),r,null,[[2,12]])})))()}}});
},{isPage:true,isComponent:true,currentFile:'sub-restaurant/goods-share/goods-share.js'});require("sub-restaurant/goods-share/goods-share.js");