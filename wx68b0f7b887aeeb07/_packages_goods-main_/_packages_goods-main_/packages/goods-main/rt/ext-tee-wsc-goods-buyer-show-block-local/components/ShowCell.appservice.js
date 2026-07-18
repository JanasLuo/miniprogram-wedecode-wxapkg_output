$gwx66_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_27 || [];
function gz$gwx66_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'buyer-show-cell'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([[7],[3,'cellTitle']])
Z([3,'b894e'])
Z([3,'查看全部'])
Z([3,'c3b686'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_27=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_27_1()
var o8F=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(r,o8F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = [$gwx66_XC_27, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = $gwx66_XC_27( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js";define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/dBf",Object.assign({},require("~/v.js").modules,{"/dBf":function(t,e,r){r.r(e);var s=r("YeA1"),u={name:"show-cell",props:{count:Number,alias:String,kdtId:Number},computed:{cellTitle(){return"买家秀"+(this.count>0?" ("+this.count+")":"")}},methods:{jumpPage(){Object(s.a)().dmc.navigate("BuyersShowList",{alias:this.alias,kdtId:this.kdtId})}},ud:!0},a=r("9ZMt");e.default=a.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js");