$gwx63_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_0 || [];
function gz$gwx63_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isProductLaunch']])
Z([3,'_tic'])
Z([3,'c65ec0'])
Z([[6],[[7],[3,'theme']],[1,'general']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isWaitSold']]],[1,50],[1,0]])
Z([1,false])
Z([3,'2'])
Z([3,'#dcdee0'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_0=true;
var x=['./packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'percentage',3,'showPivot',4,'strokeWidth',5,'trackColor',6],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = [$gwx63_XC_0, './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = $gwx63_XC_0( './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js";define("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("b1uX",Object.assign({},require("~/v.js").modules,{b1uX:function(t,e,i){i.r(e);var r=i("q29p"),o=i.n(r),u=i("NHEX"),s=i.n(u),a={props:{opt:{type:Object,default:()=>({})}},data:()=>({}),computed:{themeVars(){var t;return(null==(t=this.opt)?void 0:t.themeVars)||""},theme(){var t;return(null==(t=this.opt)?void 0:t.theme)||{}},isWaitSold(){var t;return Boolean(null==(t=this.opt)?void 0:t.goodsActivity.waitToSold)},isProductLaunch:()=>!0,title(){return this.isWaitSold?"[预约中] 预约后商品将加入购物车，及时抢购哦":"[抢购中] 商品火热开售中，尽快加购下单哦"},desc(){var t,e;if(this.isProductLaunch){var i=s()(null==(t=this.opt)?void 0:t.goodsActivity,"waitToSold.startSoldTime"),{endTime:r}=null==(e=this.opt)?void 0:e.umpActivity.productLaunch;return"抢购时间："+o()(i,"YYYY.MM.DD HH:mm:ss")+" 至 "+o()(r,"YYYY.MM.DD HH:mm:ss")}}},created(){},ud:!0},d=i("9ZMt");e.default=d.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js'});require("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js");