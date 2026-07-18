$gwx_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_54 || [];
function gz$gwx_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadimage'])
Z([3,'cropperload'])
Z([3,'clickcut'])
Z([3,'clickSubmit'])
Z([1,true])
Z([[7],[3,'height']])
Z([3,'image-cropper'])
Z([[7],[3,'src']])
Z(z[4])
Z([[7],[3,'width']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_54=true;
var x=['./pages/children-cut/children-cut.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_54_1()
var c1K=_mz(z,'image-cropper',['bindimageload',0,'bindload',1,'bindtapcut',1,'bindtapcutsubmit',2,'disable_rotate',3,'height',4,'id',5,'imgSrc',6,'limit_move',7,'width',8],[],e,s,gg)
_(r,c1K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/children-cut/children-cut.wxml'] = [$gwx_XC_54, './pages/children-cut/children-cut.wxml'];else __wxAppCode__['pages/children-cut/children-cut.wxml'] = $gwx_XC_54( './pages/children-cut/children-cut.wxml' );
	;__wxRoute = "pages/children-cut/children-cut";__wxRouteBegin = true;__wxAppCurrentFile__="pages/children-cut/children-cut.js";define("pages/children-cut/children-cut.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../utils/util.js"),t=require("../../utils/https.js"),i=require("../../utils/qiniuUploader");Page({data:{src:"",width:250,height:250,qiniuToken:""},onLoad:function(n){wx.hideShareMenu({success:function(n){}}),this.qiniugetToken(),this.cropper=this.selectComponent("#image-cropper"),this.setData({src:n.img}),wx.showLoading({title:"加载中"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},cropperload:function(n){},loadimage:function(n){wx.hideLoading(),this.cropper.imgReset()},clickcut:function(n){wx.previewImage({current:n.detail.url,urls:[n.detail.url]})},clickSubmit:function(n){var t=n.detail.url.split("//"),e="".concat(t[t.length-1]);i.upload(n.detail.url,(function(n){var t=getCurrentPages();t[t.length-1];t[t.length-2].setData({userInfoImg:n.imageURL}),wx.navigateBack({})}),(function(n){}),{region:"ECN",domain:"http://qiniu.wangqiuban.cn",key:e,uptoken:this.data.qiniuToken},(function(n){}),(function(){}),(function(){}),(function(n){}))},qiniugetToken:function(){var i=this;t.requestPost({url:n.pageInfo.BSurl+n.apiInfo.qiniuGetToken,params:{},message:"",success:function(n){i.setData({qiniuToken:n.token})},fail:function(n){}})},chooseImg:function(){var n=this;wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(t){var e=t.tempFilePaths[0],o=e.split("."),u="".concat(o[o.length-2],".").concat(o[o.length-1]);i.upload(e,(function(t){n.setData({submitInfo:!1}),n.cropper=n.selectComponent("#image-cropper"),n.setData({src:t.imageURL}),wx.showLoading({title:"加载中"})}),(function(n){}),{region:"ECN",domain:"http://qiniu.wangqiuban.cn",key:u,uptoken:n.data.qiniuToken},(function(n){}),(function(){}),(function(){}),(function(n){}))}})}});
},{isPage:true,isComponent:true,currentFile:'pages/children-cut/children-cut.js'});require("pages/children-cut/children-cut.js");