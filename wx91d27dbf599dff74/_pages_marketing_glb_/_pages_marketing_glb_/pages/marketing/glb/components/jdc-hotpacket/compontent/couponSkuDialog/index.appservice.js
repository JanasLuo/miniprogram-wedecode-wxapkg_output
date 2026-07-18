$gwx69_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_26 || [];
function gz$gwx69_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponRewardShow']])
Z([[7],[3,'formatTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_26=true;
var x=['./pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_26_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,1,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
}
fCJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.wxml'] = [$gwx69_XC_26, './pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.wxml'] = $gwx69_XC_26( './pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.js";define("pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},e=require("../../../../../../../bases/component.js"),a=require("../../../../../../../common/biz.js"),r=require("../../report"),n=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/stream-constants")),o=require("../../../../common/zw-report"),i=require("../../common/util.js");new e.JDComponent({properties:{list:Object,query:Object,pageId:String,couponRewardData:Object,couponRewardShow:Boolean,StreamConstants:{type:Object,value:n.default}},data:{currentPage:0,currentSkuList:[],formatTime:0},ready:function(){var e=this.properties.couponRewardData.promotionSkuInfos,a=this.data.currentPage,n=e.slice(3*a,3*(a+1));(0,r.addPtagExposure)(31,{skuid:n.map(function(t){return t.promotionSkuId}).join(",")}),this.getCouponTimeLeft(),this.setData({currentSkuList:n.map(function(e){return t({},e,{uniKey:e.promotionSkuId+a})}),currentPage:a+1})},methods:{handleGotoSkuDetail:function(t){var e=t.currentTarget.dataset.skuid,a=(0,r.getPtag)(34);(0,r.addPtag)(34,{skuid:e}),this.$gotoItem({sku:e,ptag:a})},handleAddCart:function(t){var e=this,n=t.currentTarget.dataset.skuid;(0,r.addPtag)(35,{skuid:n}),(0,a.addCart)({skuId:n,buyNum:1}).then(function(t){e.toast.show({icon:"none",content:"加购成功"})}).catch(function(t){e.toast.show({icon:"none",content:"哎呦 加购失败再尝试下吧"})})},handleAddAllCart:function(){this.$goto("/pages/cart/cart/cart")},handleExchange:function(){var e=this,a=this.properties.couponRewardData&&this.properties.couponRewardData.promotionSkuInfos?this.properties.couponRewardData.promotionSkuInfos:[],n=a.length,o=3*this.data.currentPage%n,i=3*(this.data.currentPage+1)%n,s=[];if(o>i){var u=a.slice(o),d=a.slice(0,i);s=u.concat(d)}else s=a.slice(o,i);(0,r.addPtag)(37,{skuid:s.map(function(t){return t.promotionSkuId}).join(",")}),s.forEach(function(t){(0,r.addPtagExposure)(36,{skuid:t.promotionSkuId})}),this.setData({currentSkuList:s.map(function(a){return t({},a,{uniKey:a.promotionSkuId+e.data.currentPage})}),currentPage:this.data.currentPage+1})},getCouponTimeLeft:function(){var t=this;this.properties.couponRewardData&&this.properties.couponRewardData.endTime&&(this._timeSroll&&this.$clearInterval(this._timeSroll),this._timeSroll=this.$setInterval(function(){var e=t.properties.couponRewardData.endTime-Date.now();if(e>0){var a=(0,i.getTimeDetail)(e);t.setData({formatTime:a})}else t.$clearInterval(t._timeSroll)},1e3))},reportClick:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};(0,o.ZwReportClick)({pageId:this.data.StreamConstants.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:e,eparam:t({},a,{activityid:this.data.list.activeId,channel:this.data.query.channel||"",id:this.data.pageId})})},reportExpo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};(0,o.ZwReportExpo)({pageId:this.data.StreamConstants.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:e,eparam:t({},a,{activityid:this.data.list.activeId,channel:this.data.query.channel||"",id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.js'});require("pages/marketing/glb/components/jdc-hotpacket/compontent/couponSkuDialog/index.js");