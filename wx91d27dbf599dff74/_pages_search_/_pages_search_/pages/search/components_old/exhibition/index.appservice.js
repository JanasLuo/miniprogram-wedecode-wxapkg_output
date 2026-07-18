$gwx29_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_30 || [];
function gz$gwx29_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[10],[[6],[[7],[3,'shopList']],[1,0]]],[[8],'idx',[1,0]]])
Z([3,'base__shop--short'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_30=true;
var x=['./pages/search/components_old/exhibition/index.wxml','./template/shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_30_1()
var eHN=e_[x[0]].i
_ai(eHN,x[1],e_,x[0],2,2)
var bIN=_v()
_(r,bIN)
var oJN=_oz(z,1,e,s,gg)
var xKN=_gd(x[0],oJN,e_,d_)
if(xKN){
var oLN=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bIN.wxXCkey=3
xKN(oLN,oLN,bIN,gg)
gg.f=cur_globalf
}
else _w(oJN,x[0],6,22)
eHN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/exhibition/index.wxml'] = [$gwx29_XC_30, './pages/search/components_old/exhibition/index.wxml'];else __wxAppCode__['pages/search/components_old/exhibition/index.wxml'] = $gwx29_XC_30( './pages/search/components_old/exhibition/index.wxml' );
	;__wxRoute = "pages/search/components_old/exhibition/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/exhibition/index.js";define("pages/search/components_old/exhibition/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var o=0,s=Array(e.length);o<e.length;o++)s[o]=e[o];return s}return Array.from(e)}var o=require("../../../../bases/component.js"),s=require("../../path.js"),t=require("../../list/managers/report.manager"),r={"自营":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7792/270/1427377021/1088/6d981d81/599cf545Na1f3ceb4.png"},"京东好店":{size:[56,14],src:"//img11.360buyimg.com/jdphoto/s112x28_jfs/t14554/205/1842763392/2625/f44cdabc/5a5c7090Ne9b78604.png"},"yohome店铺":{size:[56,14],src:"//img11.360buyimg.com/jdphoto/s112x28_jfs/t15673/79/1640911352/5197/3171e6ff/5a5c7076N82df55a4.png"},"优惠券":{size:[34,14],src:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t18313/177/2646756182/2247/3a860d55/5b0260baNc465c33f.png"},"上新":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18130/217/2434125589/1284/8812f67c/5af5645dN125bb775.png"},"秒杀":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7867/19/1452018090/1756/1c57bcf8/599cf3f5N7dbe95e5.png"},"满减":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18766/170/2599757442/1957/ae32b760/5b027c81N676d7b5a.png"},"促销":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18355/80/2601247209/1641/4af07c44/5b0260a5Nf9f47459.png"}};new o.JDComponent({properties:{venderId:{type:String,value:""},type:{type:String,value:""}},data:{shopList:[]},ready:function(){this.gotoShop=this.helper.throttle(this.gotoShop,1e3)},attached:function(){var e=this,o=this.data.venderId;s.searchCoupon.getShopInfo(o,function(o,s){if(!o){var t=Object.assign(s,{commonGoodShopCode:1}),r=e._assignShopInfo(t);e.setData({shopList:[r]})}})},methods:{formatNumbers:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return e<1e4?e:(e/=1e4)<1e3?e.toFixed(1)+"万":"999万+"},_assignShopInfo:function(o){var s,t=o.shopInfo,i=o.commonGoodShopCode,a=void 0===i?0:i,n=o.categoryGoodShopCode,g=void 0===n?0:n,d=o.scoreRankRateGrade,c=o.squareLogo,p=o.rectLogo,h=[],m=!1;p?h=[p,180,60]:(m=!0,h=[c,60,60]);var f={isSquare:m,tags:[],shopTags:[],titleTags:[],brief:t.brief,id:t.venderId,name:t.shopName,rate:d||0,score:t.totalScore,goods:this.formatNumbers(t.goodsNum),fans:this.formatNumbers(t.shopFansNum),brand:(s=this.helper).getImg.apply(s,e(h)),banner:t.fPicUrl?this.helper.getImg(t.fPicUrl,446,184):""};return"1"==t.isZy?f=Object.assign(f,{isZy:!0,titleTags:"1000353065"!=t.venderId?[r["自营"]]:[]}):1==a?f.shopTags.push(r["京东好店"]):1002==g&&f.shopTags.push(r["yohome店铺"]),f},gotoShop:function(e){var o=e.currentTarget.dataset,s=o.id,r=o.name,i=o.index;this.$goto("/pages/shop/index/index",{venderId:s,shopName:r}),(0,t.reportClick)("CLICK_SC_TOP_SHOP",{venderid:s,venderind:i+1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/exhibition/index.js'});require("pages/search/components_old/exhibition/index.js");