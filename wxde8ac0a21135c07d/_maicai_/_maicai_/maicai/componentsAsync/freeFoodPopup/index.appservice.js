$gwx61_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_64 || [];
function gz$gwx61_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'innerShow']])
Z([3,'bottom'])
Z([1,99])
Z([3,'free-food-popup'])
Z(z[0])
Z([3,'free-food-popup__close'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/price-detail-popup-close.3fa294.png'])
Z([[2,'>'],[[6],[[7],[3,'levelTabTitles']],[3,'length']],[1,1]])
Z([[7],[3,'curAddOnTips']])
Z([[8],'wxParseData',[[7],[3,'curAddOnTips']]])
Z([3,'wxParse'])
Z([a,[3,'free-food-popup__body '],[[2,'?:'],[[7],[3,'valid']],[1,''],[1,'free-food-popup__body--invalid']]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'skuId'])
Z([3,'handleSkuSelect'])
Z([[7],[3,'item']])
Z([3,'领光了'])
Z([3,'free-food-popup__empty-img'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/no_order_160_160.b5b0782.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_64=true;
var x=['./maicai/componentsAsync/freeFoodPopup/index.wxml','../../lib/wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_64_1()
var bG4=e_[x[0]].i
_ai(bG4,x[1],e_,x[0],1,1)
var oH4=_mz(z,'pop-base',['catchtouchmove',-1,'isFullScreen',-1,'bind:maskclick',0,'show',1,'type',1,'zIndex',2],[],e,s,gg)
var xI4=_mz(z,'view',['catchtouchmove',-1,'class',4],[],e,s,gg)
var cL4=_mz(z,'image',['bind:tap',5,'class',1,'src',2],[],e,s,gg)
_(xI4,cL4)
var oJ4=_v()
_(xI4,oJ4)
if(_oz(z,8,e,s,gg)){oJ4.wxVkey=1
}
var fK4=_v()
_(xI4,fK4)
if(_oz(z,9,e,s,gg)){fK4.wxVkey=1
var hM4=_v()
_(fK4,hM4)
var oN4=_oz(z,11,e,s,gg)
var cO4=_gd(x[0],oN4,e_,d_)
if(cO4){
var oP4=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
hM4.wxXCkey=3
cO4(oP4,oP4,hM4,gg)
gg.f=cur_globalf
}
else _w(oN4,x[0],1,979)
}
var lQ4=_mz(z,'scroll-view',['scrollY',-1,'class',12],[],e,s,gg)
var aR4=_v()
_(lQ4,aR4)
if(_oz(z,13,e,s,gg)){aR4.wxVkey=1
var tS4=_v()
_(aR4,tS4)
var eT4=function(oV4,bU4,xW4,gg){
var fY4=_mz(z,'cart-sku-item',['bind:skuSelect',16,'data',1,'invalidText',2],[],oV4,bU4,gg)
_(xW4,fY4)
return xW4
}
tS4.wxXCkey=4
_2z(z,14,eT4,e,s,gg,tS4,'item','index','skuId')
}
else{aR4.wxVkey=2
var cZ4=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(aR4,cZ4)
}
aR4.wxXCkey=1
aR4.wxXCkey=3
aR4.wxXCkey=3
_(xI4,lQ4)
oJ4.wxXCkey=1
fK4.wxXCkey=1
_(oH4,xI4)
_(r,oH4)
bG4.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/componentsAsync/freeFoodPopup/index.wxml'] = [$gwx61_XC_64, './maicai/componentsAsync/freeFoodPopup/index.wxml'];else __wxAppCode__['maicai/componentsAsync/freeFoodPopup/index.wxml'] = $gwx61_XC_64( './maicai/componentsAsync/freeFoodPopup/index.wxml' );
	;__wxRoute = "maicai/componentsAsync/freeFoodPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/componentsAsync/freeFoodPopup/index.js";define("maicai/componentsAsync/freeFoodPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../mt-app-adaptor").getApp,t=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,a=t(require("../../npm/@babel/runtime/regenerator/index.js")),i=t(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js")),l=require("../../utils/logger.js"),r=require("../../utils/parse.js"),n=require("../../utils/request.js"),o=require("../../utils/component.js"),s=e();o({properties:{show:{type:Boolean,observer:function(e){e?(this.data.operateCartParams={},this.getDataAndOpenPopup()):this.setData({innerShow:!1})}},promotionType:{type:Number},operateType:{type:Number}},data:{innerShow:!1,title:"",levelTabs:[],list:[],curAddOnTips:"",valid:!0,operateCartParams:{},loadingFreeVegetable:!1},methods:{getDataAndOpenPopup:function(){var e=this;return(0,i.default)(a.default.mark((function t(){var i,o,d,u,p,v;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!e.data.loadingFreeVegetable){t.next=3;break}return t.abrupt("return");case 3:return e.data.loadingFreeVegetable=!0,s.page().loading(!0),d={poi:s.$poiId,operateType:e.data.operateType},t.next=8,(0,n.get)({url:"/malluser/cart/"+s.$poiId+"/freeVegetableTabs",params:d});case 8:u=t.sent,s.page().loading(!1),p=(null==u?void 0:u.levelTabs)||[],v=p.map((function(e){return{title:e.title,subTitle:e.subTitle}})),e.levelTabItems=p.map((function(e){return e.items||[]})),e.levelAddOnTipsArr=p.map((function(e){return e.addOnTips?(0,r.parse)(e.addOnTips):""})),e.defaultTab=u.defaultTab||0,e.freeFoodPopupMvReport(u),v.forEach((function(t,a){e.tabMvReport(a,t.title)})),e.setData({title:u.title,valid:u.valid,loadingFreeVegetable:!1,innerShow:!0,levelTabTitles:v,currentTab:e.defaultTab,list:(null==p||null===(i=p[e.defaultTab])||void 0===i?void 0:i.items)||[],curAddOnTips:(null===(o=e.levelAddOnTipsArr)||void 0===o?void 0:o[e.defaultTab])||""}),t.next=27;break;case 20:t.prev=20,t.t0=t.catch(0),l.log.warn("免费菜列表获取失败",t.t0),s.page().loading(!1),s.page().toast("免费菜列表获取失败，请稍后重试~"),e.setData({loadingFreeVegetable:!1}),e.handleClose();case 27:case"end":return t.stop()}}),t,null,[[0,20]])})))()},freeFoodPopupMvReport:function(e){var t=0;if(null==e?void 0:e.valid)for(var a=e.levelTabs||[],i=0;i<a.length;i++)for(var l,r=(null===(l=a[i])||void 0===l?void 0:l.items)||[],n=0;n<r.length;n++){var o=r[n];if(1!==(null==o?void 0:o.entryType))break;t++}s.$lxLog.mv("b_chaoshi_e5pim1qq_mv",{available_num:t})},tabMvReport:function(e,t){s.$lxLog.mv("b_chaoshi_kokzgswc_mv",{is_def:e===this.defaultTab,title:t})},getCurrentTabTitle:function(){var e,t=this.data,a=t.levelTabTitles,i=t.currentTab;return(null==a?void 0:a.length)>1&&(null==a||null===(e=a[i])||void 0===e?void 0:e.title)||""},getSelectedSkuIdAndTabTitle:function(){var e=this,t="null",a="";return this.levelTabItems.forEach((function(i,l){i.forEach((function(i){var r,n,o;i.selected&&(t=i.skuId,(null===(r=e.data.levelTabTitles)||void 0===r?void 0:r.length)>1&&(a=(null===(n=e.data.levelTabTitles)||void 0===n||null===(o=n[l])||void 0===o?void 0:o.title)||""))}))})),{selectedSkuId:t,selectedTabTitle:a}},handleTabChange:function(e){var t,a,i,l=e.currentTarget.dataset.newTab,r=(null===(t=this.levelTabItems)||void 0===t?void 0:t[l])||[],n=(null===(a=this.levelAddOnTipsArr)||void 0===a?void 0:a[l])||"";s.$lxLog.mc("b_chaoshi_kokzgswc_mc",{title:(null===(i=this.data.levelTabTitles[l])||void 0===i?void 0:i.title)||""}),this.setData({currentTab:l,list:r,curAddOnTips:n})},handleSkuSelect:function(e){var t,a;s.$lxLog.mc("b_chaoshi_qxl5n3x2_mc",{sku_id:null===(t=e.detail)||void 0===t?void 0:t.skuId,title:this.getCurrentTabTitle()});var i=e.detail||{};if(this.data.valid){if("INVERT"!==i.type&&i.skuId){var l=i.skuId,r=i.promotionId;this.levelTabItems.forEach((function(e){e.forEach((function(e){e.selected=e.skuId===l}))}));var n=(null===(a=this.levelTabItems)||void 0===a?void 0:a[this.data.currentTab])||[];this.setData({list:n,operateCartParams:{cartOpType:"REDEMPTION",opTarget:{promotionId:r,opTargets:[{skuId:l,promotionId:r,promotionType:this.data.promotionType}]}}})}}else s.page().toast({message:"不支持更换免费菜"})},handleClose:function(){this.triggerEvent("close")},handleConfirm:function(){var e=this.getSelectedSkuIdAndTabTitle(),t=e.selectedSkuId,a=e.selectedTabTitle;s.$lxLog.mc("b_chaoshi_ciw2iapy_mc",{sku_id:t,title:a}),this.data.operateCartParams.cartOpType?this.triggerEvent("confirm",this.data.operateCartParams):this.triggerEvent("confirm",{cartOpType:"REFRESH"}),this.handleClose()}}});
},{isPage:false,isComponent:true,currentFile:'maicai/componentsAsync/freeFoodPopup/index.js'});require("maicai/componentsAsync/freeFoodPopup/index.js");