$gwx42_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_50 || [];
function gz$gwx42_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'shrink']],[1,'animationNarrow'],[1,'animationExpand']]])
Z([a,[[7],[3,'customStyle']],[3,' '],[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'position']],[1,': ']],[[7],[3,'offsetX']]],[1,'rpx;']]])
Z([3,'display: flex;'])
Z([3,'c-appliance-pendant'])
Z([[6],[[6],[[7],[3,'skuConsultEntryData']],[3,'preConsultButtonVO']],[3,'buttonPicture']])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'79rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_50=true;
var x=['./asyncCommonPackage/aa86.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_50_1()
var o8X=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var c9X=_mz(z,'ebdf',['needComposed',-1,'newAdd',-1,'inlineStyle',3,'lxId',1],[],e,s,gg)
var o0X=_mz(z,'aebi',['isBlockImg',-1,'src',5,'webpConf',1],[],e,s,gg)
_(c9X,o0X)
_(o8X,c9X)
_(r,o8X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/aa86.wxml'] = [$gwx42_XC_50, './asyncCommonPackage/aa86.wxml'];else __wxAppCode__['asyncCommonPackage/aa86.wxml'] = $gwx42_XC_50( './asyncCommonPackage/aa86.wxml' );
	;__wxRoute = "asyncCommonPackage/aa86";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/aa86.js";define("asyncCommonPackage/aa86.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,a=t().yx_req("./1838.js"),r=a(t().yx_req("./8e21.js")),i=require("./24f9.js"),s=a(t().yx_req("./b232.js")),u=require("./dc02.js");t().yx_req("./b8a1.js")(e),(0,i.defineComponent)({data:{interval:null,shrink:!0},properties:{duration:{type:Number,value:3e3},offsetX:{type:Number,value:0},position:{type:String,value:"left"},customStyle:{type:String,value:""},skuConsultEntryData:{type:Object,value:{}},pageCid:{type:String,value:""}},methods:{handleClick:function(){var t=this.data.skuConsultEntryData,e=t.preConsultButtonVO,a=t.skuId,i=t.skuIdStr,u=e.jumpUrl;u&&(s.default.$cat.reportCustomMetricsV2("SKUDETAIL_APPLIANCE",1,{sampleRate:1,skuIdStr:i,skuId:a}),s.default.$lxLog.mc("b_youxuan_tkmhu8ov_mc",(0,r.default)({},this.getParams()),{cid:this.data.pageCid}),s.default.$router.goto(u))},handleScroll:function(){var t=this;this.data.shrink&&this.setData({shrink:!1}),this.interval&&(clearInterval(this.interval),this.interval=null);var e=this.properties.duration;this.interval=setTimeout((function(){t.data.shrink||t.setData({shrink:!0}),clearInterval(t.interval)}),e)},getParams:function(){var t=this.data.skuConsultEntryData,e=t.skuId,a=t.skuTitle,r=t.groupHeadId,i=t.productCategoryList,s=void 0===i?[]:i;return{sku_id:e,sku_title:a,gh_id:r,back_fcategory_id:this.getCategoryID(s,u.LEVELS.FIRST),back_scategory_id:this.getCategoryID(s,u.LEVELS.SECOND),back_tcategory_id:this.getCategoryID(s,u.LEVELS.THIRD),back_fourthcategory_id:this.getCategoryID(s,u.LEVELS.FOURTH)}},getCategoryID:function(t,e){var a;return(null==t||null==(a=t.find((function(t){return(null==t?void 0:t.level)===e})))?void 0:a.categoryId)||0}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/aa86.js'});require("asyncCommonPackage/aa86.js");