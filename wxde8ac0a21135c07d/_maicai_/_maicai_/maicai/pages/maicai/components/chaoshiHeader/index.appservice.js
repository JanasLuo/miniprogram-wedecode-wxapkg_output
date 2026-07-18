$gwx61_XC_114=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_114 || [];
function gz$gwx61_XC_114_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_114_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_114_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_114_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'chaoshi-header'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'bannerList']],[3,'length']],[[2,'!'],[[7],[3,'newCustomerArea']]]],[[2,'!'],[[6],[[7],[3,'newCustomerAreaV2']],[3,'skuArea']]]])
Z([[7],[3,'bannerList']])
Z([[2,'?:'],[[6],[[7],[3,'newCustomerAreaV2']],[3,'couponArea']],[1,''],[[7],[3,'bannerPic']]])
Z([[7],[3,'newCustomerArea']])
Z([3,'refreshNewsAreaData'])
Z([3,'chaoshi-header__news-area'])
Z(z[4])
Z([1,false])
Z([[7],[3,'newCustomerAreaV2']])
Z(z[6])
Z(z[9])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'subtopBannerList']],[3,'length']],[[2,'!'],[[7],[3,'newCustomerArea']]]],[[2,'!'],[[7],[3,'newCustomerAreaV2']]]])
Z([[7],[3,'subtopBannerList']])
Z([[7],[3,'secondTopBannerStyle']])
Z([[2,'>'],[[6],[[6],[[7],[3,'brandPromotion']],[3,'brandInfoList']],[3,'length']],[1,0]])
Z([[7],[3,'brandPromotion']])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'newCustomerArea']]],[[2,'!'],[[7],[3,'newCustomerAreaV2']]]],[[7],[3,'newBrandStyle']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_114_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_114_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_114=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_114=true;
var x=['./maicai/pages/maicai/components/chaoshiHeader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_114_1()
var oHVB=_n('view')
_rz(z,oHVB,'class',0,e,s,gg)
var xIVB=_v()
_(oHVB,xIVB)
if(_oz(z,1,e,s,gg)){xIVB.wxVkey=1
var hMVB=_mz(z,'chaoshi-banner',['showCustomIndicator',-1,'bannerList',2,'bannerPic',1],[],e,s,gg)
_(xIVB,hMVB)
}
var oJVB=_v()
_(oHVB,oJVB)
if(_oz(z,4,e,s,gg)){oJVB.wxVkey=1
var oNVB=_mz(z,'news-area',['bind:refresh',5,'customClass',1,'initialValue',2,'showTitle',3],[],e,s,gg)
_(oJVB,oNVB)
}
else if(_oz(z,9,e,s,gg)){oJVB.wxVkey=2
var cOVB=_mz(z,'news-area-v2',['customClass',10,'initialValue',1],[],e,s,gg)
_(oJVB,cOVB)
}
var fKVB=_v()
_(oHVB,fKVB)
if(_oz(z,12,e,s,gg)){fKVB.wxVkey=1
var oPVB=_mz(z,'second-top-banner',['bannerList',13,'bannerStyle',1],[],e,s,gg)
_(fKVB,oPVB)
}
var cLVB=_v()
_(oHVB,cLVB)
if(_oz(z,15,e,s,gg)){cLVB.wxVkey=1
var lQVB=_mz(z,'new-brand',['brandPromotion',16,'customStyle',1],[],e,s,gg)
_(cLVB,lQVB)
}
xIVB.wxXCkey=1
xIVB.wxXCkey=3
oJVB.wxXCkey=1
oJVB.wxXCkey=3
oJVB.wxXCkey=3
fKVB.wxXCkey=1
fKVB.wxXCkey=3
cLVB.wxXCkey=1
cLVB.wxXCkey=3
_(r,oHVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_114";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_114();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/chaoshiHeader/index.wxml'] = [$gwx61_XC_114, './maicai/pages/maicai/components/chaoshiHeader/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/chaoshiHeader/index.wxml'] = $gwx61_XC_114( './maicai/pages/maicai/components/chaoshiHeader/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/chaoshiHeader/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/chaoshiHeader/index.js";define("maicai/pages/maicai/components/chaoshiHeader/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../utils/component.js")(new function(){this.methods={refreshNewsAreaData:function(e){this.triggerEvent("refresh",e.detail)}},this.properties={bannerList:{type:Array,value:[]},newCustomerArea:{type:Object,value:null},newCustomerAreaV2:{type:Object,value:null},brandPromotion:{type:Object,value:{}},subtopBannerList:{type:Array,value:[]},atmosphere:{type:Object,value:{},observer:function(e){if(e){var t={bannerPic:"",secondTopBannerStyle:"",newBrandStyle:""};if(e.topBgPic&&(t.bannerPic=e.topBgPic),e.subTopBgPic){var n="background:top / 100% 100% no-repeat url("+e.subTopBgPic+"@_750w_1e_1l_75Q);margin-top:-1px!important;";t.secondTopBannerStyle=n}if(e.brandPromotionPic)if(this.data.bannerList.length>0&&!e.promotionScene&&!e.homeCategoryStatus)t.newBrandStyle="";else{var r="background:top / 100% 100% no-repeat url("+e.brandPromotionPic+"@_750w_1e_1l_75Q);margin-top:-1px!important;";t.newBrandStyle=r}this.setData(t)}}}},this.data={bannerPic:"",secondTopBannerStyle:"",newBrandStyle:""}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/chaoshiHeader/index.js'});require("maicai/pages/maicai/components/chaoshiHeader/index.js");