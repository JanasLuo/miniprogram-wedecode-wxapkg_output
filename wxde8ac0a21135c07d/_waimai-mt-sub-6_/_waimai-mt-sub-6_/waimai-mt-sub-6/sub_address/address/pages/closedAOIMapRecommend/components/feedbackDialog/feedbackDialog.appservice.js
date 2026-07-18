$gwx71_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_24 || [];
function gz$gwx71_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'true'])
Z([3,'popV'])
Z([3,'onClickClose'])
Z([3,'close-icon'])
Z([3,'../../img/wm_aoi_address_feedback_close_icon.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_24=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_24_1()
var bYL=_v()
_(r,bYL)
if(_oz(z,0,e,s,gg)){bYL.wxVkey=1
var oZL=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var x1L=_mz(z,'image',['bindtap',3,'class',1,'src',2],[],e,s,gg)
_(oZL,x1L)
_(bYL,oZL)
}
bYL.wxXCkey=1
bYL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.wxml'] = [$gwx71_XC_24, './waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.wxml'] = $gwx71_XC_24( './waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.js";define("waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../store/store.js"),t=require("../../../utils/api.js"),o=require("../../../utils/util.js"),s=require("../../../utils/lxCore.js"),a=require("../../../utils/closedAOIMapManager.js"),i=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),n=i.Component,r=i.wx;n({properties:{visible:{type:Boolean,observer:function(e,t){e?this.createMaskAnimate(!0):this.createMaskAnimate(!1)}},feedback:{type:Object}},data:{visible:!1,leftButtonSelected:!1,rightButtonSelected:!1,requesting:!1,feedback:{}},storeBindings:{store:e.store,fields:{showFeedbackDialog:function(){return e.store.closeAOIRecommendModel.showFeedbackDialog}}},methods:{onClickClose:function(){e.store.closeAOIRecommendModel.showFeedbackDialog=!1},onClickButton:function(t){var o=t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.type;if(1===o){var i=e.store.closeAOIRecommendModel.addressInfo||{};s.lxCore.moduleClick(a.CLOSE_AOI_MAP_LX_CONFIG.FEEDBACK_RIDER_CAN_ENTER_CLICK,{addressid:i.id},a.CLOSE_AOI_MAP_LX_CONFIG.PV),this.setData({leftButtonSelected:!0,rightButtonSelected:!1})}else this.setData({leftButtonSelected:!1,rightButtonSelected:!0});this.requestAoiFeedback(o)},requestAoiFeedback:(0,o.throttle)((function(o){var s=this;if(!this.data.requesting){this.setData({requesting:!0});var a=e.store.closeAOIRecommendModel.aoi_id,i=e.store.closeAOIRecommendModel.addressType,n=e.store.closeAOIRecommendModel.originAddressInfo,d=e.store.closeAOIRecommendModel.addressInfo,c={aoi_id:a,latitude:2===i?n.latitude:d.latitude,longitude:2===i?n.latitude:d.latitude,address:2===i?n.address:d.address,house_number:2===i?n.house_number:d.house_number,forbidden:o};(0,t.aoiFeedback)(c,e.store).then((function(t){var a=t.toast||"感谢您的反馈";r.showToast({title:a,icon:"none",duration:2e3}),s.setData({requesting:!1,leftButtonSelected:!1,rightButtonSelected:!1}),e.store.closeAOIRecommendModel.needRecommendAoiAddress=o,e.store.closeAOIRecommendModel.showFeedbackDialog=!1})).catch((function(e){var t="";t=e&&e.message?e.message:"string"==typeof e?e:"提交失败，请稍后再试",r.showToast({title:t,icon:"none",duration:2e3}),s.setData({requesting:!1,leftButtonSelected:!1,rightButtonSelected:!1})}))}}),500),createMaskAnimate:function(e){var t=this;e?(this.setData({show:e}),this.createframeAnimate(!0)):(setTimeout((function(){t.setData({show:!1})}),300),this.createframeAnimate(!1));var o=r.createAnimation({duration:300,timingFunction:"ease-in-out",delay:0});this.maskAnimate=o,o.opacity(e?.7:0).step(),setTimeout((function(){t.setData({maskAnimate:o.export()})}),50)},createframeAnimate:function(e){var t=this,o=r.createAnimation({duration:150,timingFunction:"ease",delay:0});this.frameAnimate=o,o.opacity(e?.5:1).step(),this.setData({frameAnimate:o.export()}),setTimeout((function(){o.opacity(e?1:0).step(),t.setData({frameAnimate:o.export()})}),150)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.js'});require("waimai-mt-sub-6/sub_address/address/pages/closedAOIMapRecommend/components/feedbackDialog/feedbackDialog.js");