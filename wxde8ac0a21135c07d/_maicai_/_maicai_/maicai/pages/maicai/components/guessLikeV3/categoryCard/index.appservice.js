$gwx61_XC_116=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_116 || [];
function gz$gwx61_XC_116_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_116_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_116_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_116_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'category-c __mv-behavior'])
Z([3,'header'])
Z([3,'left'])
Z([3,'icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/category_love_icon.d6a189.png'])
Z([3,'title-pic'])
Z([[6],[[7],[3,'categoryData']],[3,'moduleTitlePic']])
Z([3,'closeCard'])
Z([3,'right'])
Z([3,'close'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/category_close_icon.7d22f3.png'])
Z([[6],[[7],[3,'categoryData']],[3,'categoryList']])
Z([3,'onCategoryMv'])
Z([3,'b_chaoshi_5pgwongl_mv'])
Z([[9],[[8],'category',[[7],[3,'item']]],[[8],'idx',[[7],[3,'index']]]])
Z([3,'clickSku'])
Z([3,'sku-content'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'sku-img'])
Z([[6],[[7],[3,'item']],[3,'skuPic']])
Z([3,'right-icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/category_right_icon.c3c536.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_116_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_116_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_116=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_116=true;
var x=['./maicai/pages/maicai/components/guessLikeV3/categoryCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_116_1()
var oBWB=_n('view')
_rz(z,oBWB,'class',0,e,s,gg)
var fCWB=_n('view')
_rz(z,fCWB,'class',1,e,s,gg)
var cDWB=_n('view')
_rz(z,cDWB,'class',2,e,s,gg)
var hEWB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cDWB,hEWB)
var oFWB=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(cDWB,oFWB)
_(fCWB,cDWB)
var cGWB=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var oHWB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(cGWB,oHWB)
_(fCWB,cGWB)
_(oBWB,fCWB)
var lIWB=_v()
_(oBWB,lIWB)
var aJWB=function(eLWB,tKWB,bMWB,gg){
var xOWB=_mz(z,'mv-component',['bindmvReport',12,'mvBid',1,'mvLxParams',2],[],eLWB,tKWB,gg)
var oPWB=_mz(z,'view',['bind:tap',15,'class',1,'data-category',2,'data-idx',3],[],eLWB,tKWB,gg)
var fQWB=_mz(z,'image',['class',19,'src',1],[],eLWB,tKWB,gg)
_(oPWB,fQWB)
var cRWB=_mz(z,'image',['class',21,'src',1],[],eLWB,tKWB,gg)
_(oPWB,cRWB)
_(xOWB,oPWB)
_(bMWB,xOWB)
return bMWB
}
lIWB.wxXCkey=4
_2z(z,11,aJWB,e,s,gg,lIWB,'item','index','')
_(r,oBWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_116";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_116();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/guessLikeV3/categoryCard/index.wxml'] = [$gwx61_XC_116, './maicai/pages/maicai/components/guessLikeV3/categoryCard/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/guessLikeV3/categoryCard/index.wxml'] = $gwx61_XC_116( './maicai/pages/maicai/components/guessLikeV3/categoryCard/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/guessLikeV3/categoryCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/guessLikeV3/categoryCard/index.js";define("maicai/pages/maicai/components/guessLikeV3/categoryCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof"),t=require("../../../../../mt-app-adaptor").getApp,a=(0,require("../../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default)(require("../../../../../npm/@babel/runtime/helpers/extends.js")),r=require("../getLxData.js"),i=require("../../../../../utils/component.js"),o=require("../../../../../components/mvComp/index.js"),d=t();i(new function(){this.behaviors=[o],this.methods={clickSku:function(e){var t=e.currentTarget.dataset,i=t.category,o=t.idx,n=this.data,s=n.sku,u=n.categoryData,l=(0,r.getCategoryLxData)(s.logicContents.skuId,s.index,u);d.$lxLog.mc("b_chaoshi_5pgwongl_mc",(0,a.default)({sku_id:i.skuId,tcategory_id:i.thirdCategoryId,tcategory_name:i.thirdCategoryName,recommend_index_id:o},l)),i.iretail&&d.$router.goto(i.iretail)},closeCard:function(){var e=this.data,t=e.sku,a=e.categoryData,i=(0,r.getCategoryLxData)(t.logicContents.skuId,t.index,a);d.$lxLog.mc("b_chaoshi_sfue4c26_mc",i),this.triggerEvent("closeCategory",{skuId:t.logicContents.skuId})},onCategoryMv:function(t){var i,o;if((null==t?void 0:t.detail)&&"object"==e(null==t?void 0:t.detail)){var n=t.detail.mvLxParams;if(n){var s=this.data,u=s.sku,l=s.categoryData,c=n.category,g=n.idx,m=null==d||null===(i=d.page())||void 0===i||null===(o=i.data)||void 0===o?void 0:o.__mvHandler;if("function"==typeof m){var y=(0,r.getCategoryLxData)(u.logicContents.skuId,u.index,l);t.detail.mvLxParams=(0,a.default)({sku_id:c.skuId,tcategory_id:c.thirdCategoryId,tcategory_name:c.thirdCategoryName,recommend_index_id:g},y),m(t)}}}}},this.properties={categoryData:{type:Object,value:{}},sku:{type:Object,value:{}}},this.data={}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/guessLikeV3/categoryCard/index.js'});require("maicai/pages/maicai/components/guessLikeV3/categoryCard/index.js");