$gwx69_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_28 || [];
function gz$gwx69_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'redPacketSkuShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_28=true;
var x=['./pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_28_1()
var cJK=_v()
_(r,cJK)
if(_oz(z,0,e,s,gg)){cJK.wxVkey=1
}
cJK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.wxml'] = [$gwx69_XC_28, './pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.wxml'] = $gwx69_XC_28( './pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.js";define("pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},a=require("../../../../../../../bases/component.js"),e=require("../../report"),r=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/stream-constants")),i=require("../../../../common/zw-report");new a.JDComponent({properties:{list:Object,query:Object,pageId:String,redPacketSkuData:Object,redPacketSkuShow:Boolean,StreamConstants:{type:Object,value:r.default}},data:{currentPage:0,currentSkuList:[]},ready:function(){var t=this.properties.redPacketSkuData.promotionSkuInfos,a=this.properties.redPacketSkuData.productId,r=this.data.currentPage,i=t.slice(3*r,3*(r+1));(0,e.addPtagExposure)("26",{skuId:i.map(function(t){return t.promotionSkuId}).join(",")});var n=i.map(function(t){return{skuid:t.promotionSkuId}});this.reportExpo(this.data.StreamConstants.INFLATEHB_EXPO_HBSKU,{sku:n,product_id:a}),this.setData({currentSkuList:i,currentPage:r+1})},methods:{handleGotoSkuDetail:function(t){var a=this.properties.redPacketSkuData.productId,r=t.currentTarget.dataset.skuid,i=(0,e.getPtag)("27");(0,e.addPtag)("27",{skuid:r}),this.reportClick(this.data.StreamConstants.INFLATEHB_SKU_HBSKU,{skuid:r,product_id:a}),this.$gotoItem({sku:r,ptag:i})},handleExchange:function(){var a=this,r=this.properties.redPacketSkuData.promotionSkuInfos,i=this.properties.redPacketSkuData.productId,n=r.length,o=3*this.data.currentPage%n,s=3*(this.data.currentPage+1)%n;console.log(o,s);var d=[];if(o>s){var u=r.slice(o),c=r.slice(0,s);d=u.concat(c)}else d=r.slice(o,s);(0,e.addPtagExposure)("28",{skuId:d.map(function(t){return t.promotionSkuId}).join(",")});var p=d.map(function(t){return{skuid:t.promotionSkuId}});this.reportClick(this.data.StreamConstants.INFLATEHB_CLICK_MOREHBSKU,{sku:p,product_id:i}),this.setData({currentSkuList:d.map(function(e){return t({},e,{uniKey:e.promotionSkuId+a.data.currentPage})}),currentPage:this.data.currentPage+1})},reportClick:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};(0,i.ZwReportClick)({pageId:this.data.StreamConstants.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.activeId,channel:this.data.query.channel||"",id:this.data.pageId})})},reportExpo:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};(0,i.ZwReportExpo)({pageId:this.data.StreamConstants.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.activeId,channel:this.data.query.channel||"",id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.js'});require("pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index.js");