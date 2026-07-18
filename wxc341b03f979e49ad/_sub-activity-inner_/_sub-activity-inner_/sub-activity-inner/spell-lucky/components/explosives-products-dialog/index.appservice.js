$gwx5_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_34 || [];
function gz$gwx5_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([[6],[[7],[3,'bigSaleInfo']],[3,'bigSaleList']])
Z([3,'goToNewUser'])
Z([a,[3,'hot-item hot-item-'],[[7],[3,'index']]])
Z(z[3][2])
Z(z[3][2])
Z([[6],[[7],[3,'item']],[3,'origin_price']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_34=true;
var x=['./sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_34_1()
var fSO=_v()
_(r,fSO)
var cTO=function(oVO,hUO,cWO,gg){
var lYO=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2],[],oVO,hUO,gg)
var aZO=_v()
_(lYO,aZO)
if(_oz(z,6,oVO,hUO,gg)){aZO.wxVkey=1
}
aZO.wxXCkey=1
_(cWO,lYO)
return cWO
}
fSO.wxXCkey=2
_2z(z,1,cTO,e,s,gg,fSO,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'] = [$gwx5_XC_34, './sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml'] = $gwx5_XC_34( './sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/explosives-products-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js";define("sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../adapter/index.js"),t=require("../../../../api/analytics.js"),o=e(require("../../../../utils/get-poi-id.js")),a=i.wxAPI.navigateTo,s={properties:{getMoney:{type:Number,value:0},bigSaleInfo:{type:Object,value:{}}},attached:function(){this.dialogShowReport(),this.bindShowLog()},data:{},methods:{onCloseExplosivesDialogLook:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_x6kpyib2_mc",val_lab:{custom:{page_type:4}}}),this.onCloseExplosivesDialog()},dialogShowReport:function(){(0,t.event)({event_type:"view",val_bid:"b_waimai_0vxjbhsu_mv",val_lab:{custom:{page_type:4}}})},bindShowLog:function(){var e=this;this.showObservers=[];try{this.data.bigSaleInfo.bigSaleList.forEach((function(i,t){e.showObservers[t]=e.createIntersectionObserver(),e.showObservers[t].relativeTo(".hot-content").relativeToViewport().observe(".hot-item-".concat(t),(function(){e.reportProductView(t,i),e.showObservers[t].disconnect()}))}))}catch(e){console.error("监听模块曝光失败",e)}},reportProductClick:function(e){var i=e.currentTarget.dataset.index;if(void 0!==i){console.log("this.data.bigSaleInfo.bigSaleList",this.data.bigSaleInfo.bigSaleList,i);var a=this.data.bigSaleInfo.bigSaleList[i],s=a.poi_id,l=a.poi_id_str,n=a.spu_id,r=a.sku_id;(0,t.event)({event_type:"click",val_bid:"b_waimai_8tgscior_mc",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(s,l),spu_id:n,sku_id:r,index:i}}})}else(0,t.event)({event_type:"click",val_bid:"b_waimai_o5tjjli9_mc",val_lab:{custom:{page_type:4}}})},reportProductView:function(e,i){var a=i.poi_id,s=i.poi_id_str,l=i.spu_id,n=i.sku_id;(0,t.event)({event_type:"view",val_bid:"b_waimai_8tgscior_mv",val_lab:{custom:{page_type:4,poi_id:(0,o.default)(a,s),spu_id:l,sku_id:n,index:e}}})},goToNewUser:function(e){this.onCloseExplosivesDialog(),this.reportProductClick(e),a({url:"/sub-activity/new-comer/index?source_id=1020"})},onCloseExplosivesDialogBtn:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_8dw67de0_mc",val_lab:{custom:{page_type:4}}}),this.onCloseExplosivesDialog()},onCloseExplosivesDialog:function(){this.triggerEvent("onCloseExplosivesDialog")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component(s);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js'});require("sub-activity-inner/spell-lucky/components/explosives-products-dialog/index.js");