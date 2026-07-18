$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./@y/dt/src/dc/cube/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y/dt/src/dc/cube/index.wxml'] = [$gwx_XC_26, './@y/dt/src/dc/cube/index.wxml'];else __wxAppCode__['@y/dt/src/dc/cube/index.wxml'] = $gwx_XC_26( './@y/dt/src/dc/cube/index.wxml' );
	;__wxRoute = "@y/dt/src/dc/cube/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y/dt/src/dc/cube/index.js";define("@y/dt/src/dc/cube/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("r5LL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{r5LL:function(e,t,i){i.r(t);var a=i("Fcif"),r=i("9ZMt"),g=i("mztD"),u=i("EqB2"),s=i("2Dtx"),n=i("/XVY"),o=Object(n.a)({row:{default:1},col:{default:2},imgs:{default:()=>[]},pageMargin:{default:0},imgMargin:{default:0},isCustom:{default:!1},extra:{default:()=>({})}}),m=i("K3Aj"),{useTpx:h}=r.default.style,c={mixins:[Object(u.a)({optDesc:o})],props:{needSubscribeMessage:{type:Boolean,default:!1},extra:{type:Object,default:()=>({})}},logicData:()=>({blockWidth:0,cubeHeight:0}),computed:{cubeStyle(){var{imgMargin:e,pageMargin:t}=this.opt,i=Object(m.a)()+e-2*t,a=this.getCubeHeight();return Object(s.a)({margin:"-"+h(this.opt.imgMargin/2),width:""+h(i),height:""+h(a)})},cubeImgs(){var{opt:e}=this,{imgs:t,isCustom:i,imgMargin:r,pageMargin:u}=e,n=this.getCubeWidth(),o=this.getCubeHeight();return t.map(e=>{var t=n*e.x+u,m=n*e.y,c=i?o-r:n*e.height-r,d=n*e.width-r,{imageUrl:l}=e;l&&(l=Object(g.a)(e.imageUrl,"!730x0.jpg"));var p=Object(s.a)({left:h(t),top:h(m),height:h(c),width:h(d),margin:h(r/2)});return Object(a.a)({},e,{imageUrl:l,style:p})})}},mounted(){},methods:{handleClick(e){var{linkType:t}=e;if(this.needSubscribeMessage&&("platform_coupon"===t||"coupon"===t))return this.$emit("handleCouponClick",{windowType:"micro_dc_link_coupon",subscribeType:"优惠券跳链",next:()=>{this.$emit("jumpToLink",e)}});this.$emit("jumpToLink",e)},getCubeWidth(){var{imgMargin:e,col:t,pageMargin:i}=this.opt;return(Object(m.a)()+e-2*i)/t},getCubeHeight(){var{imgMargin:e,isCustom:t,row:i,imgs:a}=this.opt,r=a[0]||{},g=this.getCubeWidth();return t&&r.imageWidth&&r.imageHeight?r.imageHeight/r.imageWidth*(g-e)+e:g*i}},ud:!0};t.default=r.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'@y/dt/src/dc/cube/index.js'});require("@y/dt/src/dc/cube/index.js");