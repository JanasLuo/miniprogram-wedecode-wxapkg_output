$gwx25_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_4 || [];
function gz$gwx25_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tagBlock'])
Z([3,'onTagBlockClick'])
Z([a,[3,'sale_tag_block '],[[6],[[7],[3,'item']],[3,'classDesc']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'jump']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'calcStyle']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'jumpArrow']])
Z([3,'sale-info'])
Z([3,'sale-first-line'])
Z([[6],[[7],[3,'banner']],[3,'beforePrice']])
Z([[6],[[7],[3,'banner']],[3,'afterPrice']])
Z([[8],'item',[[7],[3,'item']]])
Z(z[0])
Z([[6],[[7],[3,'banner']],[3,'afterPriceDown']])
Z(z[11])
Z(z[0])
Z([3,'index'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_4=true;
var x=['./pages/item/components/banner/banner.wxml'];d_[x[0]]={}
d_[x[0]]["tagBlock"]=function(e,s,r,gg){
var z=gz$gwx25_XC_4_1()
var b=x[0]+':tagBlock'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner/banner.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-jump',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_4_1()
var oBG=_n('view')
_rz(z,oBG,'class',7,e,s,gg)
var cCG=_n('view')
_rz(z,cCG,'class',8,e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,9,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(cCG,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_v()
_(bIG,xKG)
var oLG=_oz(z,12,eHG,tGG,gg)
var fMG=_gd(x[0],oLG,e_,d_)
if(fMG){
var cNG=_1z(z,11,eHG,tGG,gg) || {}
var cur_globalf=gg.f
xKG.wxXCkey=3
fMG(cNG,cNG,xKG,gg)
gg.f=cur_globalf
}
else _w(oLG,x[0],46,34)
return bIG
}
lEG.wxXCkey=2
_2z(z,10,aFG,e,s,gg,lEG,'item','index','')
oDG.wxXCkey=1
_(oBG,cCG)
var hOG=_v()
_(oBG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_v()
_(lSG,tUG)
var eVG=_oz(z,15,oRG,cQG,gg)
var bWG=_gd(x[0],eVG,e_,d_)
if(bWG){
var oXG=_1z(z,14,oRG,cQG,gg) || {}
var cur_globalf=gg.f
tUG.wxXCkey=3
bWG(oXG,oXG,tUG,gg)
gg.f=cur_globalf
}
else _w(eVG,x[0],56,49)
return lSG
}
hOG.wxXCkey=2
_2z(z,13,oPG,e,s,gg,hOG,'item','index','')
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/banner/banner.wxml'] = [$gwx25_XC_4, './pages/item/components/banner/banner.wxml'];else __wxAppCode__['pages/item/components/banner/banner.wxml'] = $gwx25_XC_4( './pages/item/components/banner/banner.wxml' );
	;__wxRoute = "pages/item/components/banner/banner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/banner/banner.js";define("pages/item/components/banner/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/js/behaviors/component.js")),a=require("../../common/js/util/util.js"),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../common/constants/ptag-constants.js"));new t.JDComponent({properties:{jdBaseData:Object,jxBaseData:Object,bannerData:Object},behaviors:[e.default],data:{banner:null,baseData:null,env:"jd"},observers:{jdBaseData:function(t){t&&t.bannerType&&!this.data.banner&&(this.initBanner({baseData:t}),this.exposureReport())},jxBaseData:function(t){t&&t.bannerType&&!this.data.banner&&(this.initBanner({isJx:!0,baseData:t}),this.exposureReport())}},methods:{initBanner:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.isJx,a=t.baseData;this.setData({banner:this.injectStyle(this.data.bannerData),baseData:a,env:e?"jx":"jd"})},injectStyle:function(t){var e=this,n=t.afterPrice||[],r=t.afterPriceDown||[];return n.concat(r).forEach(function(t){e.injectDetailData(t),Object.assign(t,{calcStyle:(0,a.object2style)(e.calcStyleObj(t)),classDesc:e.classDesc(t)})}),t},calcStyleObj:function(t){var e={};return t.btnColor&&(e.color=t.btnColor),t.btnBgColor&&(e.background=t.btnBgColor),e},classDesc:function(t){var e=[];return t.price&&t.btnBgColor&&e.push("coupon"),t.price||e.push("text"),e.join(" ")},injectDetailData:function(t){t.price&&(t.afterPrice||"fPromoComb"!=t.jump||(t.jumpArrow=!0),t.btnColor||(t.btnColor="#FF4142"),t.btnBgColor||(t.btnBgColor="#fff"))},onTagBlockClick:function(t){var e=(0,a.getEventDataset)(t).jump;e&&this.jumpFloorMap(e)},jumpFloorMap:function(t){"fPromoComb"==t&&this.triggerEvent("onShowDiscountLayer"),"17"==this.data.baseData.bannerType&&a.reporter.reportClick(n.CLICK_PRICE_FLOOR_BYBT_COUPON_PRICE)},exposureReport:function(){"17"==this.data.baseData.bannerType&&a.reporter.reportExposure(n.EXP_PRICE_FLOOR_BYBT_COUPON_PRICE)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/banner/banner.js'});require("pages/item/components/banner/banner.js");