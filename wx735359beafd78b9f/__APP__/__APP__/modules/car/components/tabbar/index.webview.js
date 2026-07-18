$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabbar'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'onTabbarItemTap'])
Z([a,[3,'item'],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,' active'],[1,'']]])
Z([[7],[3,'index']])
Z([a,[3,'display:'],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'showAmusement']]],[[2,'==='],[[7],[3,'index']],[1,1]]],[1,'none'],[1,'inline-flex']],[3,';']])
Z([3,'img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[[6],[[7],[3,'item']],[3,'selectedIconPath']],[[6],[[7],[3,'item']],[3,'iconPath']]])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./modules/car/components/tabbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var oV4B=_n('view')
_rz(z,oV4B,'class',0,e,s,gg)
var lW4B=_v()
_(oV4B,lW4B)
var aX4B=function(eZ4B,tY4B,b14B,gg){
var x34B=_mz(z,'view',['bind:tap',3,'class',1,'data-index',2,'style',3],[],eZ4B,tY4B,gg)
var o44B=_mz(z,'image',['class',7,'src',1],[],eZ4B,tY4B,gg)
_(x34B,o44B)
var f54B=_n('view')
_rz(z,f54B,'class',9,eZ4B,tY4B,gg)
var c64B=_oz(z,10,eZ4B,tY4B,gg)
_(f54B,c64B)
_(x34B,f54B)
_(b14B,x34B)
return b14B
}
lW4B.wxXCkey=2
_2z(z,1,aX4B,e,s,gg,lW4B,'item','index','index')
_(r,oV4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/tabbar/index.wxml'] = [$gwx_XC_42, './modules/car/components/tabbar/index.wxml'];else __wxAppCode__['modules/car/components/tabbar/index.wxml'] = $gwx_XC_42( './modules/car/components/tabbar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/car/components/tabbar/index.wxss'] = setCssToHead([".",[1],"tabbar{-webkit-align-items:center;align-items:center;background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-basis:0;flex-basis:0;-webkit-justify-content:center;justify-content:center;padding:0 ",[0,24],";position:relative;width:100%}\n.",[1],"tabbar:before{background:rgba(0,0,0,.1);content:\x22\x22;height:1px;left:0;position:absolute;right:0;top:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:top left;transform-origin:top left}\n.",[1],"item{-webkit-align-items:center;align-items:center;color:rgba(0,0,0,.92);display:-webkit-inline-flex;display:inline-flex;-webkit-flex-basis:0;flex-basis:0;-webkit-flex-direction:column;flex-direction:column;-webkit-flex-grow:1;flex-grow:1;font-size:10px;font-weight:400;-webkit-justify-content:center;justify-content:center;line-height:14px;opacity:.5;padding:7px 0 calc(1px + env(safe-area-inset-bottom));position:relative}\n.",[1],"item.",[1],"active{font-weight:600;opacity:1}\n.",[1],"tabbar .",[1],"img{height:32px;width:32px}\n.",[1],"text{padding-top:2px}\n",],undefined,{path:"./modules/car/components/tabbar/index.wxss"});
}