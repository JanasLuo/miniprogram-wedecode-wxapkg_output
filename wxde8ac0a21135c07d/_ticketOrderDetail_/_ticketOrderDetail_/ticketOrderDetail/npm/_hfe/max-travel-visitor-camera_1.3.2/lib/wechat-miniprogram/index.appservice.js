$gwx79_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_51 || [];
function gz$gwx79_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'take-photo'])
Z([3,'camera-main'])
Z([[7],[3,'cameraShow']])
Z([3,'camera-mask'])
Z([3,'https://p0.meituan.net/travelcube/e0a9bda13046174e91fcb88ba1110cba26729.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_51=true;
var x=['./ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_51_1()
var xQO=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oRO=_n('view')
_rz(z,oRO,'class',2,e,s,gg)
var fSO=_v()
_(oRO,fSO)
if(_oz(z,3,e,s,gg)){fSO.wxVkey=1
}
var cTO=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oRO,cTO)
fSO.wxXCkey=1
_(xQO,oRO)
_(r,xQO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.wxml'] = [$gwx79_XC_51, './ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.wxml'] = $gwx79_XC_51( './ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.js";define("ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticketOrderDetail",{privacyMode:!0}),t=require("./WXAPI");Component({data:{show:"",cameraShow:!0,gotoSettingModel:!1},properties:{closeCallback:{type:Function,value:null},valueCallback:{type:Function,value:null},recognizeMge:{type:Function,value:null},isCareFont:{type:Boolean,value:!1},toast:{type:Function,value:null}},methods:{noop:function(){},closeEvent:function(){this.properties.closeCallback()},returnBase64Url:function(e){var a=this,o=this;(0,t.readFile)({filePath:e,encoding:"base64",success:function(e){var t;e&&e.data?(t="data:image/png;base64,"+e.data,a.submitEvent(t)):o.showCusToast("请重新上传",o.isCareFont)},fail:function(){o.showCusToast("请重新上传",o.isCareFont)}})},choosePhoto:function(){var e=this;(0,t.chooseImage)({count:1,sizeType:["original","compressed"],sourceType:["album"],success:function(t){var a=t&&t.tempFilePaths&&t.tempFilePaths[0];e.returnBase64Url(a)},fail:function(e){console.log("上传图片失败----",e)}})},takePhoto:function(){var e=this,a=(0,t.createCameraContext)();a&&a.takePhoto({quality:"high",success:function(t){t&&t.tempImagePath&&e.returnBase64Url(t.tempImagePath)}})},submitEvent:function(a){void 0===a&&(a="");var o=a.replace(/data:image\/png;base64,/g,""),i=this;this.closeEvent(),(0,t.showLoading)({mask:!0}),e.request({url:"https://itrip.meituan.com/meilv/trade/ticket/order/recognizeIdCard",method:"POST",dataType:"json",data:{img:o,type:"id_font",desire:"id_content,name_content",confidence_reject:"1"},header:{"content-type":"application/json"},success:function(e){e&&e.data&&0===e.data.status&&e.data.data&&(e.data.data.name||e.data.data.citizen_id)?(i.recognizeMge&&i.recognizeMge("2"),i.showCusToast("识别成功，请核对信息"),i.properties.valueCallback(e.data.data)):(i.recognizeMge&&i.recognizeMge("1"),i.showCusToast("识别失败，请重新识别或手动填写"),i.properties.valueCallback({}))},fail:function(){i.recognizeMge&&i.recognizeMge("1"),i.showCusToast("识别失败，请重新识别或手动填写"),i.properties.valueCallback({})},complete:function(){(0,t.hideLoading)()}})},cameraErrorToast:function(){this.showCusToast("请点击右上角“···” - 设置 - 开启摄像头权限",2e3)},permissionError:function(){var a=this;(0,t.showModal)({title:"提示",content:"尚未进行授权，相机功能将无法使用，请打开摄像头权限",confirmText:"去授权",showCancel:!0,confirm:function(){e.openSetting({fail:function(){a.cameraErrorToast()}})},complete:function(){a.data.cameraShow&&a.setData({cameraShow:!1,gotoSettingModel:!0})}})},showCusToast:function(e,t){void 0===t&&(t=1500),e&&this.properties.toast&&this.properties.toast(e,this.isCareFont,t)}},pageLifetimes:{show:function(){this.data.gotoSettingModel&&this.setData({cameraShow:!0,gotoSettingModel:!1})},hide:function(){this.data.cameraShow&&this.setData({cameraShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.js'});require("ticketOrderDetail/npm/_hfe/max-travel-visitor-camera_1.3.2/lib/wechat-miniprogram/index.js");