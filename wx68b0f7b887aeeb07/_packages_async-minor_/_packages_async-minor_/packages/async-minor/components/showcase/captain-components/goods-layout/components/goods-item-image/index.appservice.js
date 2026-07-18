$gwx57_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_53 || [];
function gz$gwx57_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'photo '],[[7],[3,'photoClass']],[3,' '],[[2,'?:'],[[7],[3,'skeletonShow']],[1,'photo-skeleton-bg'],[1,'']],[3,' photo-class']])
Z([[7],[3,'photoStyle']])
Z([3,'tag-info'])
Z([3,'corner-mark'])
Z([3,'label'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_53=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_53_1()
var cMK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNK=_n('slot')
_rz(z,oNK,'name',2,e,s,gg)
_(cMK,oNK)
var lOK=_n('slot')
_rz(z,lOK,'name',3,e,s,gg)
_(cMK,lOK)
var aPK=_n('slot')
_rz(z,aPK,'name',4,e,s,gg)
_(cMK,aPK)
_(r,cMK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = [$gwx57_XC_53, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = $gwx57_XC_53( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2HgI",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2HgI":function(t,e,o){o.r(e);var a=o("a1Mm"),s=o("RC6s"),l=o("Xq7Z");Component({behaviors:[s.a],options:{addGlobalClass:!0,multipleSlots:!0},externalClasses:["photo-class","image-class"],properties:{layout:Number,imageUrl:{type:String,observer(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl();this.setData({curImageUrl:t,skeletonShow:e})}},soldoutFlag:String,imageFillStyle:{type:Number,value:2},imageRatio:{type:Number,value:1},isSoldout:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},isEnd:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},hideImageStatus:Boolean,isWaterfall:Boolean,goodsInfo:Object},data:{imageFillMode:"aspectFit",photoClass:"",photoStyle:null,curImageUrl:"",skeletonShow:!0,couponData:{},containerStyle:""},attached(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl(),{goodsInfo:o}=this.data;this.setData({imageFillMode:this.computeImageFillMode(),photoClass:this.computePhotoClass(),photoStyle:this.computePhotoStyle(),curImageUrl:t,skeletonShow:e,couponData:o&&o.couponData})},ready(){var{goodsInfo:t,layout:e}=this.data;t&&t.isCoupon&&+e!==l.f.BIG&&this.createSelectorQuery().select("#points-coupon-box").boundingClientRect(t=>{if(t&&t.width){var e=(.9*t.width/165).toFixed(2);this.setData({containerStyle:"transform: scale("+e+")"})}}).exec()},methods:{computeImageUrl(){var{imageUrl:t=l.l,layout:e,goodsInfo:{skeleton:o=!1}}=this.data;if(o)return{skeletonShow:!0,curImageUrl:""};var s="!400x0.jpg";return+e!==l.f.BIG&&+e!==l.f.HYBRID||(s="!730x0.jpg"),{skeletonShow:!1,curImageUrl:Object(a.a)(t,s)}},computeImageFillMode(){var{imageFillStyle:t=2,isWaterfall:e}=this.data;return e?"widthFix":2==+t?"aspectFit":"aspectFill"},computePhotoClass(){var{isSoldout:t,isEnd:e,hideImageStatus:o}=this.data;return o?"":t?"photo--soldout":e?"photo--end":""},computePhotoStyle(){var{imageRatio:t=1,isWaterfall:e,soldoutFlag:o}=this.data,a=t,s="--soldOutBgColor: "+(o?"":"rgba(0, 0, 0, 0.3)")+" ;--soldOutImageUrl: url("+(o||"https://img01.yzcdn.cn/v2/image/wsc-wap/showcase/soldout.png")+");";if(e)return s;var[r,i]=l.e[a].split(":");return"padding-top: "+100*(+i/+r).toFixed(4)+"%; "+s}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js");