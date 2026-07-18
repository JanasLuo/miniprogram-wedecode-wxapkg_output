$gwx69_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_56 || [];
function gz$gwx69_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'needHidden']],[[2,'>'],[[6],[[7],[3,'prodList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_56=true;
var x=['./pages/marketing/glb/components/jdc-newPrice/skin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_56_1()
var o8R=_v()
_(r,o8R)
if(_oz(z,0,e,s,gg)){o8R.wxVkey=1
}
o8R.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-newPrice/skin/index.wxml'] = [$gwx69_XC_56, './pages/marketing/glb/components/jdc-newPrice/skin/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-newPrice/skin/index.wxml'] = $gwx69_XC_56( './pages/marketing/glb/components/jdc-newPrice/skin/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-newPrice/skin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-newPrice/skin/index.js";define("pages/marketing/glb/components/jdc-newPrice/skin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=require("../../../../../../bases/component.js"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),o=require("../../../api.js"),r=require("../../../../../../api/Ptag/report_manager"),n=require("../../../common/zw-report"),s=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}(require("../../../common/stream-constants")),a=require("../../../../../../common/login/login.js");new e.JDComponent({behaviors:[i.default],properties:{list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},data:{needHidden:!1,prodList:[]},ready:function(){this.reportSkuList=[],this.initList(!0)},detached:function(){this.componentObserver&&this.componentObserver.disconnect()},methods:{noShow:function(){this.setData({needHidden:!1,prodList:[]})},initList:function(t){var e=this;this.reportSkuList=[];var i=this.data.list.sourceResult;if(t&&i)i.data&&i.data.productGroupResult?this.renderComponent(i.data.productGroupResult):this.noShow();else{var r=(this.data.list||{}).prodId,n=void 0===r?"17330510":r;(0,o.getProductGroupList)(n,"wqshop",{attributes:"44",needLogin:!0,needOpenId:!0,platform:2,mcChannel:2}).then(function(t){e.renderComponent(t)})}},renderComponent:function(e){var i=this,o=this.data.list,s=o.showNumber,a=void 0===s?0:s,d=o.showPtag,p=void 0===d?"":d,c=o.defaultPrice,u=o.isLogin,l=o.noLoginSwitch,h=o.floorId,f=o.prodId,g=this.data.query,m=g.channel,v=g.id,k=this.data.list,b=k.imgsrc,I=void 0===b?"":b,w=k.noLoginBg;if(I=I||"https://img13.360buyimg.com/imagetools/jfs/t1/231678/32/6985/176790/6572f18bFaae4536b/a5cd7f70ef42def7.png",w=w||"https://img10.360buyimg.com/imagetools/jfs/t1/236882/3/6598/190396/6572f1a5Fa1c777d5/69c83584c6806f50.png",e.list&&e.list.length>0){var x=[];(x=u?e.list.filter(function(t){return t.productExtInfo&&t.productExtInfo.fristNewPrice}):(x=e.list.map(function(e){return t({},e,{productExtInfo:t({},e.productExtInfo||{},{fristNewPrice:l?e.productExtInfo.fristNewPrice||c:0})})})).filter(function(t){return t.productExtInfo&&t.productExtInfo.fristNewPrice})).length>2?(x.splice(a>2?a:20),this.setData({needHidden:!0,prodList:x,imgUrl:u?I:w}),(0,n.ZwReportExpo)({eid:"W_jdgwxcx_glbmarket_firstsku_floorExpo",eparam:{logintype:u?"2":"1",floorid:h,product_id:u?f:"",channel:m,id:v}}),r.ReportManager.addPtagExposure(p)):this.noShow()}else this.noShow();this._emitComponentEvent({floorId:this.data.list.floorId,name:this.data.list.name,status:0,message:"新人楼层组件:加载成功"}),this.$setTimeout(function(){i.reportSkuExpo()},500)},goToDetail:function(t){var e=this,i=t.currentTarget.dataset.index,o=this.data.prodList[i],r=this.data.list,n=r.clickPtag,s=void 0===n?"":n,d=r.isLogin;this.$report(s),this.reportSkuClick({sku:o}),d?this.$gotoItem({sku:o.skuId,name:o.name,price:o.pPrice,cover:o.image,pps:o.pps,clickPtag:s}):(0,a.doLogin)({loginColor:{biz:"signcomponent"}}).then(function(){e.initList()}).catch(function(){})},reportSkuExpo:function(){var t=this,e=this.data.list,i=e.isLogin,o=e.floorId,r=e.prodId,a=this.data.query.channel;this.componentObserver=wx.createIntersectionObserver(this,{observeAll:!0}),this.componentObserver.relativeToViewport({bottom:10}).observe(".view-box",function(e){var d=e.dataset.item.skuId;t.reportSkuList[d]||(t.reportSkuList[d]=!0,(0,n.ZwReportExpo)({pageId:s.PAGE_CODE+String(t.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_firstsku_skuExpo",eparam:{logintype:i?"2":"1",skuid:d,floorid:o,product_id:i?r:"",channel:a,id:t.data.pageId}})),Object.keys(t.reportSkuList).length==t.data.prodList.length&&t.componentObserver&&t.componentObserver.disconnect()})},reportSkuClick:function(t){var e=t.sku,i=void 0===e?{}:e,o=this.data.list.isLogin;(0,n.ZwReportClick)({pageId:s.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_firstsku_Sku",eparam:{floorid:this.data.list.floorId,skuid:i.skuId,product_id:o?this.data.list.prodId:"",channel:this.data.query.channel||"",id:this.data.pageId,logintype:o?"2":"1"}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-newPrice/skin/index.js'});require("pages/marketing/glb/components/jdc-newPrice/skin/index.js");