$gwx79_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_99 || [];
function gz$gwx79_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChangeMagicCard'])
Z([[2,'?:'],[[7],[3,'isBigFont']],[1,'magic-card-container_care'],[1,'']])
Z([[7],[3,'isBigFont']])
Z(z[2])
Z([[7],[3,'totalCount']])
Z([[6],[[7],[3,'selectedMagicCard']],[3,'tag']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_99=true;
var x=['./ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_99_1()
var xS1=_mz(z,'discount-wrapper',['bindtap',0,'class',1,'isBigFont',1],[],e,s,gg)
var fU1=_n('tag')
_rz(z,fU1,'isBigFont',3,e,s,gg)
_(xS1,fU1)
var oT1=_v()
_(xS1,oT1)
if(_oz(z,4,e,s,gg)){oT1.wxVkey=1
var cV1=_v()
_(oT1,cV1)
if(_oz(z,5,e,s,gg)){cV1.wxVkey=1
var hW1=_n('flagship-tag')
_rz(z,hW1,'isBigFont',6,e,s,gg)
_(cV1,hW1)
}
cV1.wxXCkey=1
cV1.wxXCkey=3
}
oT1.wxXCkey=1
oT1.wxXCkey=3
_(r,xS1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.wxml'] = [$gwx79_XC_99, './ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.wxml'] = $gwx79_XC_99( './ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.js";define("ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../../../common/WXAPI")),a=o(require("../../../../../../common/tool/storage")),t=o(require("../../../../../../common/utils/event-bus")),i=require("../../../../../../common/utils/event-types"),r=require("../../../../data-center/index"),c=o(require("./mge")),d=require("../../../../data-center/const");function o(e){return e&&e.__esModule?e:{default:e}}var n=1;Component({properties:{magicCard:{type:Object,observer:function(e){this._init(e)}},magicCardTitle:{type:String,value:"抵用券"},tag:{type:String,value:"券"},isBigFont:{type:Boolean,value:!1}},data:{totalCount:0,availableCount:0,availableMagicCards:[],unavailableMagicCards:[],selectedMagicCard:{},eventTrack:{}},methods:{_init:function(e){var a,t=e.count,i=e.availableMagicCards,d=i.count,o=i.magicCardInfos,n=e.unavailableMagicCards.magicCardInfos,s=o.map((function(e){return e.code})).join(","),u=this._getSelectedMagicCard(o);a=u.code?{item_type:"平台抵用券"===this.properties.magicCardTitle?0:1,checked:1,status:2,coupon_id:s,deal_id:r.Data.currentDealId,poi_id:r.Data.poiId,title:" -¥"+u.valueByCent/100}:{item_type:"平台抵用券"===this.properties.magicCardTitle?0:1,checked:0,status:2,coupon_id:s,deal_id:r.Data.currentDealId,poi_id:r.Data.poiId,title:d+"张券可用/共"+t+"张券"},this.setData({eventTrack:a}),c.default.discountBtnMV(a),this.setData({totalCount:t,availableCount:d,availableMagicCards:o,unavailableMagicCards:n,selectedMagicCard:u})},_getSelectedMagicCard:function(e){var a={};return e.forEach((function(e){e.selected&&(a=e)})),a},_registerEvent:function(){var e=this;t.default.$once("voucher-update-success",(function(a){var c=e.data.selectedMagicCard,o=void 0===c?{}:c;if(a.code!==o.code){var s=Number(o.costType||a.costType)===n,u="";u=r.Data.discountType===d.DISCOUNT_TYPE.costEffective?i.Order.UPDATE_COST_EFFECTIVE_MAGIC_CARD:s?i.Order.UPDATE_PLATFORM_MAGIC_CARD:i.Order.UPDATE_MERCHANT_MAGIC_CARD,t.default.$emit(u,a)}}))},_cacheMagicCards:function(e){var t=this.data,i=t.availableMagicCards,r=t.unavailableMagicCards,c=t.selectedMagicCard;a.default.set("voucher-"+e,{magicCards:i,unavailableMagicCards:r,selectedMagicCard:c})},_redirectToVoucher:function(a){var t=this.properties.magicCardTitle;e.default.navigateTo("/pages/voucher/index?from=order&title="+t+"&id="+a)},onChangeMagicCard:function(){var e,a=r.Data.dealInfos,t=void 0===a?{}:a,i=r.Data.travelDate,d=r.Data.currentDealId,o=this.data,s=o.selectedMagicCard.costType,u=void 0===s?n:s,l=o.eventTrack,C=i+"-"+d+"-"+(null===(e=t[d])||void 0===e?void 0:e.count)+"-"+u;c.default.discountBtnMC(l),this._registerEvent(),this._cacheMagicCards(C),this._redirectToVoucher(C)}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.js'});require("ticketOrderDetail/pages/order/components/normal-discount/components/magic-card/index.js");