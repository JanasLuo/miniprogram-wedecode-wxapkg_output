$gwx5_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_19 || [];
function gz$gwx5_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isIpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_19=true;
var x=['./sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml','../../../../pages/base-component/alert.wxml','../../../../pages/base-component/confirm.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_19_1()
var l7G=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
_ic(x[3],e_,x[0],e,s,r,gg);
var a8G=_v()
_(r,a8G)
if(_oz(z,0,e,s,gg)){a8G.wxVkey=1
}
a8G.wxXCkey=1
l7G.pop()
l7G.pop()
l7G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1],x[2],x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'] = [$gwx5_XC_19, './sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml'] = $gwx5_XC_19( './sub-activity-inner/new-user-coupon/components/qrcode-module/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/qrcode-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/qrcode-module/index.js";define("sub-activity-inner/new-user-coupon/components/qrcode-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../view_click.js")),i=e(require("../../../../utils/mix.js")),a=require("../../../../utils/text-constant.js"),s=require("../../../../utils/ipx.js"),n=require("../../../../pages/component_base.js"),o={properties:{qrcodeUrl:{type:String,value:""},Lxparams:{type:Object,value:{}}},behaviors:[n],data:{isIpx:s()},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},draw:function(){var e=this,t=wx.createCanvasContext("inviteQrcode",this),i=[{url:"https://p0.meituan.net/travelcube/4f0129378d1c41878fc883879e7ff93f251657.png@750w_80q",dWidth:280,dHeight:380,dx:0,dy:0},{url:this.data.qrcodeUrl,dWidth:130,dHeight:130,dx:75,dy:163.5}],a=[];i.forEach((function(t){var i=t.url;a.push(e.downLoadImage(i))}));try{Promise.all(a).then((function(a){t.clearRect(0,0,280,380);for(var s=0;s<i.length;s++){var n=i[s],o=n.dx,c=void 0===o?0:o,r=n.dy,u=void 0===r?0:r,d=n.dWidth,l=n.dHeight;t.drawImage(a[s],c,u,d,l)}t.draw(!0,(function(){e.canvasToTempFilePath()}))}))}catch(e){this.toast({message:"图片保存失败，请稍后重试！"})}},downLoadImage:function(e){return new Promise((function(t,i){wx.downloadFile({url:e,success:function(e){t(e.tempFilePath)},fail:function(e){i(e)}})}))},canvasToTempFilePath:function(){var e=this;wx.canvasToTempFilePath({canvasId:"inviteQrcode",success:function(t){e.saveImage(t.tempFilePath)},fail:function(){e.toast({message:"图片保存失败，请稍后重试！"})}},this)},saveImage:function(e){var t=this;wx.authorize({_mt:{sceneToken:"dj-1ed07545a430ed5c"},scope:"scope.writePhotosAlbum",success:function(){wx.hideLoading(),t.saveImageToPhotos(e)},fail:function(i){if(wx.hideLoading(),i.errMsg&&-1!==i.errMsg.indexOf("auth")){var s=wx.openSetting;s?t.confirm({message:"为了保存图片分享到朋友圈闪购需要您的相册权限",textOK:"去开启",ok:function(){s({success:function(i){i.authSetting["scope.writePhotosAlbum"]&&t.saveImageToPhotos(e)}})},cancel:function(){t.alert({message:a.NO_ALBUM_PERMISSION})}}):t.alert({message:a.NO_ALBUM_PERMISSION})}}})},saveImageToPhotos:function(e){var t=this;wx.saveImageToPhotosAlbum({_mt:{sceneToken:"dj-1ed07545a430ed5c"},filePath:e,success:function(){t.toast({message:"图片已保存到本地相册"})},fail:function(){t.toast({message:"图片保存失败，请稍后重试"})}})},onSaveImage:function(){var e=this;this._lxViewClick("click","b_waimai_c71itfpf_mc"),this.onSaving||(wx.showLoading({title:"加载中"}),this.draw()),this.onSaving=!0,setTimeout((function(){e.onSaving=!1,wx.hideLoading()}),3e3)}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(o,t.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/qrcode-module/index.js'});require("sub-activity-inner/new-user-coupon/components/qrcode-module/index.js");