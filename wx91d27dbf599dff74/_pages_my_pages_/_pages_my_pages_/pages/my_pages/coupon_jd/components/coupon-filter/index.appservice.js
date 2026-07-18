$gwx18_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_25 || [];
function gz$gwx18_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'filterDetailToggle']])
Z([3,'tabIdx'])
Z([[7],[3,'filterList']])
Z([3,'name'])
Z([[2,'=='],[[7],[3,'filterTabIndex']],[[7],[3,'tabIdx']]])
Z([[2,'=='],[[7],[3,'filterTabIndex']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_25=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_25_1()
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
var xYG=_n('view')
var f1G=_v()
_(xYG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_v()
_(c5G,l7G)
if(_oz(z,4,o4G,h3G,gg)){l7G.wxVkey=1
}
l7G.wxXCkey=1
return c5G
}
f1G.wxXCkey=2
_2z(z,2,c2G,e,s,gg,f1G,'item','tabIdx','name')
var oZG=_v()
_(xYG,oZG)
if(_oz(z,5,e,s,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
_(oXG,xYG)
}
oXG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'] = [$gwx18_XC_25, './pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'] = $gwx18_XC_25( './pages/my_pages/coupon_jd/components/coupon-filter/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-filter/index.js";define("pages/my_pages/coupon_jd/components/coupon-filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),t=require("../../common/utils"),i=require("../../common/config"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/Ptag/report_manager_wqvue")),s=require("../../common/reportManager"),n=(0,t.getEnv)(),r={props:{currentPage:{type:Number},firstDataLoaded:{type:Boolean},isHideMailInWxapp:{type:Number},isHideBaiTiaoInJxWxapp:{type:Number}},store:function(){return{state:{filterDetailToggle:!1,filterTabIndex:0,filterList:[{name:"类型",selectedIndex:0,status:"jxwxapp"==n?i.FILTER_TYPES_JXWXAPP:"jdwxapp"==n?i.FILTER_TYPES_JDWXAPP:i.FILTER_TYPES},{name:"状态",selectedIndex:0,status:i.FILTER_STATE},{name:"优惠力度",selectedIndex:0,status:i.FILTER_DISCOUNT}]},actions:{}}},data:{},watch:{isHideMailInWxapp:function(e,t){1!=e||"jxwxapp"!=n&&"jdwxapp"!=n||(this.filterList[0].status="jxwxapp"==n?i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JXWXAPP_ARR.has(e.key)}):i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JDWXAPP_ARR.has(e.key)}))},isHideBaiTiaoInJxWxapp:function(e,t){1==e&&"jxwxapp"==n&&"jxwxapp"==n&&(this.filterList[0].status=i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JXWXAPP_ARR.has(e.key)}))}},computed:{},created:function(){},methods:{switchFilterTab:function(e){var t=e.currentTarget.dataset.tabIdx;t!=this.filterTabIndex?(this.filterDetailToggle=!0,this.filterTabIndex=t):this.filterDetailToggle=!this.filterDetailToggle,this.$emit("emitEvent",{eventName:"toggleMask",param:{maskToggle:this.filterDetailToggle}});var i=["7155.11.18","7155.11.19","7155.11.20","7155.11.21"][t];a.default.addPtag(i)},resetFilter:function(){this.filterList[0].selectedIndex=0,this.filterList[1].selectedIndex=0,this.filterList[2].selectedIndex=0},selectFilterItem:function(e){var t=e.currentTarget.dataset,i=t.tabIdx,s=t.index;this.filterList[i].selectedIndex=s;var n=this.filterList[0].status[this.filterList[0].selectedIndex].data||[],r=this.filterList[1].status[this.filterList[1].selectedIndex].data||0,l=this.filterList[2].status[this.filterList[2].selectedIndex].key;this.$emit("emitEvent",{eventName:"selectFilter",param:{typeIncludeList:n,useableStatus:r,sortKey:l}}),this.filterDetailToggle=!1,a.default.addPtag("7155.11.25")},gotoExchangeCoupon:function(){this.filterDetailToggle=!1,(0,s.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_topExchangeCode",pageId:"W_jdgwxcx_MyJDCouponList"}),this.$emit("emitEvent",{eventName:"gotoExchangeCoupon"})},showCouponRule:function(){this.filterDetailToggle=!1,this.$emit("emitEvent",{eventName:"toggleMask",param:{maskToggle:!1}}),this.$root.modal.show(i.COUPON_USE_RULE),a.default.addPtag("7155.11.23"),(0,s.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_useRules"})}}};new e.WqComponent(r,"coupon-tab");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-filter/index.js'});require("pages/my_pages/coupon_jd/components/coupon-filter/index.js");