$gwx48_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_20 || [];
function gz$gwx48_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShow']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'onTopicClick'])
Z([[7],[3,'list']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_20=true;
var x=['./waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_20_1()
var cZI=_v()
_(r,cZI)
if(_oz(z,0,e,s,gg)){cZI.wxVkey=1
var h1I=_mz(z,'Topic',['bind:onTopicClick',1,'list',1,'title',2],[],e,s,gg)
_(cZI,h1I)
}
cZI.wxXCkey=1
cZI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.wxml'] = [$gwx48_XC_20, './waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.wxml'] = $gwx48_XC_20( './waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.js";define("waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../utils/baseComponent.js"),a=require("../../utils/lx.js"),e=i(require("../../utils/jumpToUrl.js"));(0,n.baseComponent)({properties:{data:{type:Object,value:{},observer:function(i,t){if(i!==t){var n=((i||{}).moduleData||{}).moduleList;this.setData({isShow:!0,title:"活动",list:this.generateListData(n),moduleList:n})}}}},data:{isShow:!1,title:"",list:[],moduleList:[]},lifetimes:{attached:function(){var i=(((this.properties||{}).data||{}).moduleData||{}).moduleList;this.setData({isShow:!0,title:"活动",list:this.generateListData(i),moduleList:i})}},methods:{generateListData:function(i){var t,n=this;return null==i||null===(t=i.map((function(i){if(!i)return null;if("tejiaban-zhulimianpindan"===(null==i?void 0:i.activityUniqueId))return(0,a.lxView)("b_waimai_55z0tsju_mv",{activity_type:1,status:1}),{activityUniqueId:null==i?void 0:i.activityUniqueId,icon:null==i?void 0:i.pictureUrl,desc:null==i?void 0:i.text,jumpUrl:null==i?void 0:i.jumpUrl};if("phf-zhulimiandan"===(null==i?void 0:i.activityUniqueId)){var t=(i||{}).jsonData||{},e=t.hasOpeningOrder,l=t.activityStatus,o=0===l&&e?2:0!==l||e?"":1;return(0,a.lxView)("b_waimai_ld8xogmv_mv",{activity_type:1,status:o,custom:{activity_status:0===l?1:2}}),{activityUniqueId:null==i?void 0:i.activityUniqueId,lxObj:{status:o,custom:{activity_status:0===l?1:2}},icon:i.jsonData&&i.jsonData.textInfo&&i.jsonData.textInfo.middleStaticContent&&i.jsonData.textInfo.middleStaticContent.pictureUrl,desc:i.jsonData&&i.jsonData.textInfo&&i.jsonData.textInfo.middleStaticContent&&i.jsonData.textInfo.middleStaticContent.title,ruleUrl:i.jsonData&&i.jsonData.textInfo&&i.jsonData.textInfo.middleStaticContent&&i.jsonData.textInfo.middleStaticContent.ruleUrl}}var u,d,s,r;return"pinhaofan-productDetailPageZhongBuHengTiaoBaopinActivity"===(null==i?void 0:i.activityUniqueId)?(n.$base.lxmv("b_waimai_1jfbcp71_mv","c_waimai_chfs1vtb",{activity_id:null==i?void 0:i.activityUniqueId,entry_id:"entrance_pinhaofanshangpinxiangqingyezhongbuhengtiao_et_code",is_exceed_subsidy_ceiling:null!=i&&null!==(u=i.jsonData)&&void 0!==u&&u.greaterThanPromotion?1:0,phf_groupbuy_price:null==i||null===(d=i.jsonData)||void 0===d?void 0:d.baopinGroupPrice,resource_id:null==i?void 0:i.id,spu_id:null==i||null===(s=i.jsonData)||void 0===s||null===(r=s.spuInfo)||void 0===r?void 0:r.spuId}),{activityUniqueId:null==i?void 0:i.activityUniqueId,icon:null==i?void 0:i.pictureUrl,desc:null==i?void 0:i.text,jumpUrl:null==i?void 0:i.jumpUrl,buttonImg:null==i?void 0:i.buttonImg}):null})))||void 0===t?void 0:t.filter((function(i){return null!==i})).slice(0,2)},onTopicClick:function(i){var n;if(this.triggerEvent("onComponentClick"),"pinhaofan-productDetailPageZhongBuHengTiaoBaopinActivity"===(null===(n=i.detail)||void 0===n?void 0:n.activityUniqueId)){var l,o,u,d,s,r,v,c,p,m,_,f,h=null===(l=this.data.moduleList)||void 0===l?void 0:l.filter((function(i){return"pinhaofan-productDetailPageZhongBuHengTiaoBaopinActivity"===(null==i?void 0:i.activityUniqueId)}));null==h||null===(o=h[0])||void 0===o||null===(u=o.jsonData)||void 0===u||u.greaterThanPromotion,this.$base.lxmc("b_waimai_1jfbcp71_mc","c_waimai_chfs1vtb",{activity_id:null==h||null===(d=h[0])||void 0===d?void 0:d.activityUniqueId,entry_id:"entrance_pinhaofanshangpinxiangqingyezhongbuhengtiao_et_code",is_exceed_subsidy_ceiling:null!=h&&null!==(s=h[0])&&void 0!==s&&null!==(r=s.jsonData)&&void 0!==r&&r.greaterThanPromotion?1:0,phf_groupbuy_price:null==h||null===(v=h[0])||void 0===v||null===(c=v.jsonData)||void 0===c?void 0:c.baopinGroupPrice,resource_id:null==h||null===(p=h[0])||void 0===p?void 0:p.id,spu_id:null==h||null===(m=h[0])||void 0===m||null===(_=m.jsonData)||void 0===_||null===(f=_.spuInfo)||void 0===f?void 0:f.spuId}),this.$base.fire("baopinActToPhf","__product_detail")}else{var y=i.detail,j=y.jumpUrl,b=y.ruleUrl,g=y.activityUniqueId,D=y.lxObj,I=j||b,U="phf-zhulimiandan"===g,x=U?t({activity_type:1},D):{activity_type:1,status:1};if((0,a.lxClick)(U?"b_waimai_ld8xogmv_mc":"b_waimai_55z0tsju_mc",t({},x)),!I)return;(0,e.default)(I)}}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.js'});require("waimai-bargain-sub1/async-market-components/product-detail-banner/components/D/index.js");