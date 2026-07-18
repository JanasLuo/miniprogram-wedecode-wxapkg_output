$gwx79_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_121 || [];
function gz$gwx79_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'take-photo'])
Z([3,'camera-main'])
Z([[7],[3,'cameraShow']])
Z([3,'camera-mask'])
Z([3,'https://p0.meituan.net/travelcube/e0a9bda13046174e91fcb88ba1110cba26729.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_121=true;
var x=['./ticketOrderDetail/pages/order/components/take-photo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_121_1()
var cS7=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oT7=_n('view')
_rz(z,oT7,'class',2,e,s,gg)
var lU7=_v()
_(oT7,lU7)
if(_oz(z,3,e,s,gg)){lU7.wxVkey=1
}
var aV7=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oT7,aV7)
lU7.wxXCkey=1
_(cS7,oT7)
_(r,cS7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/take-photo/index.wxml'] = [$gwx79_XC_121, './ticketOrderDetail/pages/order/components/take-photo/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/take-photo/index.wxml'] = $gwx79_XC_121( './ticketOrderDetail/pages/order/components/take-photo/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/take-photo/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/take-photo/index.js";define("ticketOrderDetail/pages/order/components/take-photo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticketOrderDetail",{privacyMode:!0}),t=u(require("../../../../common/WXAPI")),a=u(require("../../../../common/utils/event-bus")),o=u(require("../../../../common/utils/event-types")),n=u(require("../../fetch-data")),i=u(require("../../mge")),s=u(require("../../../../common/utils/getSceneToken")),r=u(require("../../../../npm/@hfe/mini-privacy-api/dist/index.js"));function u(e){return e&&e.__esModule?e:{default:e}}Component({data:{src:"",gotoSettingModel:!1,cameraShow:!0},methods:{noop:function(){},closeEvent:function(){a.default.$emit(o.default.Order.CLOSE_TAKE_PHOTO)},returnBase64Url:function(e){var a=this;t.default.readFile({filePath:e,encoding:"base64",success:function(e){if(e&&e.data){var o="data:image/png;base64,"+e.data;a.submitEvent(o)}else t.default.showToast({icon:"none",title:"请重新上传"})},fail:function(){t.default.showToast({icon:"none",title:"请重新上传"})}})},choosePhoto:function(){var e=this;t.default.chooseImage({sceneToken:s.default.orderAlbum,count:1,sizeType:["original","compressed"],sourceType:["album"],success:function(t){var a=t&&t.tempFilePaths&&t.tempFilePaths[0];e.returnBase64Url(a)},fail:function(e){console.log("上传图片失败----",e)}})},takePhoto:function(){var e=this;r.default.createCameraContext({_mt:{sceneToken:s.default.orderCamera}}).takePhoto({quality:"high",success:function(t){t&&t.tempImagePath&&e.returnBase64Url(t.tempImagePath)}})},resultMv:function(e){e.name&&e.citizen_id?i.default.MV("b_travel_hk681qcu_mv",{select_content:"身份证",status:2}):i.default.MV("b_travel_hk681qcu_mv",{select_content:"身份证",status:1})},submitEvent:function(e){var i=this;void 0===e&&(e="");var s=e.replace(/data:image\/png;base64,/g,"");this.closeEvent(),t.default.showLoading({mask:!0}),n.default.takePhoto({img:s||""}).then((function(e){0===e.status&&e.data&&(e.data.name||e.data.citizen_id)?(t.default.hideLoading(),i.resultMv(e.data),a.default.$emit(o.default.Order.GET_CARD_DATA,e.data)):(t.default.hideLoading(),t.default.showToast({icon:"none",duration:1500,title:"识别失败，请重新识别或手动填写"}))})).catch((function(){t.default.hideLoading(),t.default.showToast({icon:"none",duration:1500,title:"识别失败，请重新识别或手动填写"})}))},cameraErrorToast:function(){t.default.showToast({icon:"none",duration:2e3,title:"请点击右上角“···” - 设置 - 开启摄像头权限"})},error:function(){var a=this;t.default.showModal({title:"提示",content:"尚未进行授权，相机功能将无法使用，请打开摄像头权限",confirmText:"去授权",showCancel:!0,confirm:function(){e.openSetting({fail:function(){a.cameraErrorToast()}})},complete:function(){a.data.cameraShow&&a.setData({cameraShow:!1,gotoSettingModel:!0})}})}},pageLifetimes:{show:function(){this.data.gotoSettingModel&&this.setData({cameraShow:!0,gotoSettingModel:!1})}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/take-photo/index.js'});require("ticketOrderDetail/pages/order/components/take-photo/index.js");