$gwx2_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_20 || [];
function gz$gwx2_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image-uploader-container'])
Z([[2,'!=='],[[6],[[7],[3,'imageList']],[3,'length']],[[7],[3,'maxCount']]])
Z([[7],[3,'visible']])
Z([3,'999'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_20=true;
var x=['./sub-package-seller/pages/publisher/components/image-uploader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_20_1()
var xEF=_n('view')
_rz(z,xEF,'class',0,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,1,e,s,gg)){oFF.wxVkey=1
}
var fGF=_mz(z,'drawer',['visible',2,'zindex',1],[],e,s,gg)
_(xEF,fGF)
oFF.wxXCkey=1
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/publisher/components/image-uploader/index.wxml'] = [$gwx2_XC_20, './sub-package-seller/pages/publisher/components/image-uploader/index.wxml'];else __wxAppCode__['sub-package-seller/pages/publisher/components/image-uploader/index.wxml'] = $gwx2_XC_20( './sub-package-seller/pages/publisher/components/image-uploader/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/publisher/components/image-uploader/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/publisher/components/image-uploader/index.js";define("sub-package-seller/pages/publisher/components/image-uploader/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[9730],{"B+Yk":function(e,t,a){var i=a("3+UJ"),r=a("JF9m"),n=getApp();Component({properties:{imageList:{type:Array,value:[]},localUploadImage:{type:String,value:""}},data:{visible:!1,maxCount:9},observers:{localUploadImage:function(e){e&&this.autoUpload(e)}},methods:{setDrawerVisible:function(){this.setData({visible:!0}),(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubYploadImgClk")},handleUpload:function(e){var t=this,a=[];n.login.getSession((function(e){for(var t in e)a.push(t+"="+e[t])}));var o=e.target.dataset.type;this.report(o),"camera"===o||"album"===o?(0,r.I)({maxCount:this.data.maxCount-this.data.imageList.length,sourceType:[o],sizeType:["compressed"],data:{"content-type":"multipart/form-data",bizCode:"fleamarket",name:"fileFromAlbum"},header:{cookie:a.join("; "),"content-type":"multipart/form-data"}}).then((function(e){t.triggerEvent("addImage",{res:e.resList})})).catch((function(e){-9999!==e.errorCode&&(0,i.CF)(e.errorMessage)})):"chat"===o&&(0,r.I)({onGetWxFilePathList:this.chooseChatImage.bind(this),data:{"content-type":"multipart/form-data",bizCode:"fleamarket",name:"fileFromAlbum"},header:{cookie:a.join("; "),"content-type":"multipart/form-data"}}).then((function(e){t.triggerEvent("addImage",{res:e.resList})})).catch((function(e){-9999!==e.errorCode&&(0,i.CF)(e.errorMessage)})),this.setData({visible:!1})},report:function(e){"camera"===e?(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubShootClk"):"album"===e?(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubAlbumClk"):"chat"===e?(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubChatClk"):"cancel"===e&&(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubImgCancleClk")},chooseChatImage:function(){var e=this;return new Promise((function(t,a){wx.chooseMessageFile({count:e.data.maxCount-e.properties.imageList.length,type:"image",success:function(e){t(e.tempFiles.map((function(e){return e.path})))},fail:function(e){a(e)}})}))},handlePreviewImage:function(e){var t=e.currentTarget.dataset.index,a=this.properties.imageList.map((function(e){return e.url}));wx.previewImage({urls:a,current:a[t],fail:function(e){(0,i.CF)(e)}})},handleImageDelete:function(e){(0,i.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubDeleteImgClk"),this.triggerEvent("deleteImage",{index:e.currentTarget.dataset.index})},autoUpload:function(e){var t=this,a=[];n.login.getSession((function(e){for(var t in e)a.push(t+"="+e[t])})),(0,r.I)({onGetWxFilePathList:function(){return new Promise((function(t,a){t([e])}))},data:{"content-type":"multipart/form-data",bizCode:"fleamarket",name:"fileFromAlbum"},header:{cookie:a.join("; "),"content-type":"multipart/form-data"}}).then((function(e){t.triggerEvent("addImage",{res:e.resList})})).catch((function(e){-9999!==e.errorCode&&(0,i.CF)(e.errorMessage)}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"B+Yk",e(e.s="B+Yk")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-seller/pages/publisher/components/image-uploader/index.js'});require("sub-package-seller/pages/publisher/components/image-uploader/index.js");