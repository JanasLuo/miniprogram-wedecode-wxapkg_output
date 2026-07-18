$gwx61_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_12 || [];
function gz$gwx61_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'bottom'])
Z([3,'onPopupMv'])
Z([3,'b_chaoshi_5g6q6dt1_mv'])
Z([3,'add-cart-recommend-popup'])
Z(z[0])
Z([3,'icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/icon_close.10bcd22.png'])
Z([[7],[3,'showPromotionInfo']])
Z([3,'recommend-promotion-info'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'floatLayerAddOnInfo']],[3,'labelText']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'floatLayerAddOnInfo']],[3,'addOnText']]]])
Z([3,'sku-list'])
Z([3,'itemIndex'])
Z([3,'item'])
Z([[7],[3,'formateList']])
Z([3,'skuId'])
Z([[9],[[8],'bid',[1,'b_chaoshi_ovnymmal_mc']],[[8],'val',[[6],[[7],[3,'addBtnMcParams']],[[7],[3,'itemIndex']]]]])
Z([3,'goDetail'])
Z([3,'onCardMvReport'])
Z([[7],[3,'cardType']])
Z([3,'sku-item'])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'popupLxData']])
Z([[9],[[8],'width',[1,'196rpx']],[[8],'height',[1,'196rpx']]])
Z([[7],[3,'item']])
Z([3,'b_chaoshi_bv7jozwy_mv'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_12=true;
var x=['./maicai/components/addCartRecommendPopupV2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_12_1()
var fWD=_mz(z,'popup',['catchtouchmove',-1,'bind:maskclick',0,'isFullScreen',1,'show',1,'type',2],[],e,s,gg)
var cXD=_mz(z,'mv-component',['bind:mvReport',4,'mvBid',1],[],e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',6,e,s,gg)
var c1D=_mz(z,'image',['bind:tap',7,'class',1,'src',2],[],e,s,gg)
_(hYD,c1D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,10,e,s,gg)){oZD.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',11,e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,12,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,13,e,s,gg)){a4D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,o2D)
}
var t5D=_mz(z,'scroll-view',['scrollY',-1,'class',14],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_mz(z,'recommend-card',['addBtnLxData',19,'bind:goDetail',1,'bind:onMvReport',2,'cardType',3,'externalClass',4,'index',5,'lxData',6,'size',7,'sku',8,'skuMvBid',9],[],x9D,o8D,gg)
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=4
_2z(z,17,b7D,e,s,gg,e6D,'item','itemIndex','skuId')
_(hYD,t5D)
oZD.wxXCkey=1
_(cXD,hYD)
_(fWD,cXD)
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/addCartRecommendPopupV2/index.wxml'] = [$gwx61_XC_12, './maicai/components/addCartRecommendPopupV2/index.wxml'];else __wxAppCode__['maicai/components/addCartRecommendPopupV2/index.wxml'] = $gwx61_XC_12( './maicai/components/addCartRecommendPopupV2/index.wxml' );
	;__wxRoute = "maicai/components/addCartRecommendPopupV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/addCartRecommendPopupV2/index.js";define("maicai/components/addCartRecommendPopupV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../mt-app-adaptor").getApp,e=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,o=e(require("../../npm/@babel/runtime/helpers/extends.js")),a=e(require("../../utils/constants/btnLxMap.js")),i=require("../../eventbus/contants.js"),n=require("../../utils/component.js"),r={app_trace:"",arrange_type:"",content_type:"",fcategory_id:"",fcategory_name:"",keyword:"",origin_index_id:"",origin_sku_id:"",scategory_id:"",scategory_name:"",sceneId:"",screen_word:"",tcategory_id:"",tcategory_name:"",trace:""},l=14,d=9,u=t(),s=u.$event;function m(t,e,o){var i,n,r,l,d;return void 0===o&&(o=""),{origin_price:(null==t||null===(i=t.dashPrice)||void 0===i?void 0:i.text)||"",content_name:(null==t||null===(n=t.skuTitle)||void 0===n?void 0:n.text)||"",sale_type:t.sellButton?a.default[t.sellButton.status]:"",sale_price:(null==t||null===(r=t.sellPrice)||void 0===r?void 0:r.text)||"",sku_id:t.skuId,index_id:e,related_reason_id:"",related_reason_title:(null==t||null===(l=t.relateReasonVO)||void 0===l||null===(d=l.relateReason)||void 0===d?void 0:d.text)||"",promotion_list:(null==t?void 0:t.promotionList)||"",module_type:t.multiSkuPromotionType||"",module_name:o}}n({properties:{cardType:{type:String,value:"mid"},floatLayerAddOnInfo:{type:Object,value:{},observer:function(){this.showPromotionInfo()}},show:{type:Boolean,value:!1},title:{type:String,value:""},titlePromotionName:{type:String,value:""},multiSkuPromotionType:{type:String,value:"",observer:function(){this.showPromotionInfo()}},multiSkuPromotionId:{type:String,value:""},list:{type:Array,value:[],observer:function(t){var e=this.formateData(t);this.setData({formateList:e}),this.genAddBtnParams(t)}},popupLxData:{type:Object,value:{}}},data:{showPromotionInfo:!1,addBtnMcParams:[],formateList:[]},lifetimes:{attached:function(){s.on(i.UPDATE_RECOMMEND_SUBTITLE,this.updateRecommendTitle.bind(this))},detached:function(){s.off(i.UPDATE_RECOMMEND_SUBTITLE,this.updateRecommendTitle.bind(this))}},methods:{formateData:function(t){return this.addSkuData(t)},addSkuData:function(t){var e=this;return t&&t.length&&(t=t.map((function(t,o){return e.genLxData(t,o)}))),t},onCardMvReport:function(e){var a=t(),i=e.detail,n=i.sku,l=i.index;a.$lxLog.mv("b_chaoshi_bv7jozwy_mv",(0,o.default)({},m(n,l,this.data.titlePromotionName),r))},genLxData:function(t,e){return t.lxData={bid:"b_chaoshi_ovnymmal_mc",cid:"chaoshi_ovnymmal",val:(0,o.default)({},m(t,e,this.data.titlePromotionName),r)},t},genAddBtnParams:function(t){var e=this,a=t.map((function(t,a){var i=m(t,a,e.data.titlePromotionName);return(0,o.default)({},r,i,{poi_id:u.$poiId})}));this.setData({addBtnMcParams:a})},goDetail:function(e){var a=t(),i=e.detail,n=i.sku,l=void 0===n?{}:n,d=i.index,u="/pages/skuDetail/index?originalPoiId="+a.$poiId+"&skuId="+l.skuId;l.detailPagePic&&(u+="&detailPagePic="+encodeURIComponent(l.detailPagePic)),a.$lxLog.mc("b_chaoshi_bv7jozwy_mc",(0,o.default)({},m(l,d,this.data.titlePromotionName),r)),a.$router.goto(u)},showPromotionInfo:function(){var t=this.data,e=t.multiSkuPromotionType,o=t.floatLayerAddOnInfo,a=[l,d].includes(+e)&&!!o&&(!!o.labelText||!!o.addOnText);this.setData({showPromotionInfo:a})},updateRecommendTitle:function(t){var e;this.setData({floatLayerAddOnInfo:null==t||null===(e=t.promotionInfo)||void 0===e?void 0:e.floatLayerAddOnInfo})},showPopup:function(t){this.setData((0,o.default)({show:!0},t))},closePopup:function(){this.setData({show:!1})},onPopupMv:function(e){var a=t(),i=e.detail.mvBid,n=this.data,l=n.multiSkuPromotionType,d=n.titlePromotionName;a.$lxLog.mv(i,(0,o.default)({},r,this.data.popupLxData,{module_type:l,module_name:d}))}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/addCartRecommendPopupV2/index.js'});require("maicai/components/addCartRecommendPopupV2/index.js");