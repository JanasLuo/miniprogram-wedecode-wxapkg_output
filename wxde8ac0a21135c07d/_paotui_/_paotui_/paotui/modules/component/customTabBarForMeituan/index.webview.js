$gwx102_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_13 || [];
function gz$gwx102_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-bar'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'switchTab'])
Z([3,'tab-bar-item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'pagePath']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'selected']],[[7],[3,'index']]],[[6],[[7],[3,'item']],[3,'selectedIconPath']],[[6],[[7],[3,'item']],[3,'iconPath']]])
Z([a,[3,'font-weight: '],[[2,'?:'],[[2,'==='],[[7],[3,'selected']],[[7],[3,'index']]],[1,'bold'],[1,'normal']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[7],[3,'showCouponCount']])
Z([3,'red-bag-bubble'])
Z([3,'debounce'])
Z([3,'clickCouponCountBubble-1000'])
Z([a,[3,' '],[[2,'+'],[[2,'?:'],[[2,'>'],[[7],[3,'couponCount']],[1,99]],[1,'99+'],[[7],[3,'couponCount']]],[1,'个红包可用']],[3,' ']])
Z(z[12])
Z([3,'right-btn'])
Z([3,'closeCouponBubble-1000'])
Z([3,'https://p0.meituan.net/paotui/kejwn1b89l.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_13=true;
var x=['./paotui/modules/component/customTabBarForMeituan/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_13_1()
var o6O=_n('view')
_rz(z,o6O,'class',0,e,s,gg)
var c8O=_v()
_(o6O,c8O)
var h9O=function(cAP,o0O,oBP,gg){
var aDP=_mz(z,'view',['bind:tap',3,'class',1,'data-index',2,'data-path',3],[],cAP,o0O,gg)
var tEP=_n('image')
_rz(z,tEP,'src',7,cAP,o0O,gg)
_(aDP,tEP)
var eFP=_n('view')
_rz(z,eFP,'style',8,cAP,o0O,gg)
var bGP=_oz(z,9,cAP,o0O,gg)
_(eFP,bGP)
_(aDP,eFP)
_(oBP,aDP)
return oBP
}
c8O.wxXCkey=4
_2z(z,1,h9O,e,s,gg,c8O,'item','index','index')
var f7O=_v()
_(o6O,f7O)
if(_oz(z,10,e,s,gg)){f7O.wxVkey=1
var oHP=_n('view')
_rz(z,oHP,'class',11,e,s,gg)
var xIP=_mz(z,'view',['bind:tap',12,'data-tap-method',1],[],e,s,gg)
var oJP=_oz(z,14,e,s,gg)
_(xIP,oJP)
_(oHP,xIP)
var fKP=_mz(z,'image',['bind:tap',15,'class',1,'data-tap-method',2,'src',3],[],e,s,gg)
_(oHP,fKP)
_(f7O,oHP)
}
f7O.wxXCkey=1
f7O.wxXCkey=3
_(r,o6O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/customTabBarForMeituan/index.wxml'] = [$gwx102_XC_13, './paotui/modules/component/customTabBarForMeituan/index.wxml'];else __wxAppCode__['paotui/modules/component/customTabBarForMeituan/index.wxml'] = $gwx102_XC_13( './paotui/modules/component/customTabBarForMeituan/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/customTabBarForMeituan/index.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"tab-bar{background:#fff;border-top:",[0,1]," solid #eee;bottom:0;display:flex;height:",[0,110],";left:0;overflow:visible;padding-bottom:env(safe-area-inset-bottom);position:fixed;right:0;z-index:2000000}\n.",[1],"tab-bar-item{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center;text-align:center}\n.",[1],"tab-bar-item wx-image{height:",[0,48],";width:",[0,48],"}\n.",[1],"tab-bar-item wx-view{color:#000;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,28],";margin-top:",[0,4],"}\n.",[1],"red-bag-bubble{align-items:center;background:#ffd100;border-radius:",[0,10],";bottom:calc(",[0,120]," + env(safe-area-inset-bottom));color:#333;display:flex;font-size:",[0,26],";font-weight:700;height:",[0,84],";line-height:",[0,84],";padding-left:",[0,30],";position:absolute;right:calc(16% - ",[0,110],");text-align:center;z-index:2}\n.",[1],"red-bag-bubble::before{border-left:",[0,18]," solid transparent;border-right:",[0,18]," solid transparent;border-top:",[0,20]," solid #ffd100;bottom:",[0,-19],";content:\x22\x22;height:0;position:absolute;right:",[0,100],";width:0}\n.",[1],"red-bag-bubble .",[1],"right-btn{height:",[0,14],";margin:0 ",[0,24],";width:",[0,14],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/customTabBarForMeituan/index.wxss:1:734)",{path:"./paotui/modules/component/customTabBarForMeituan/index.wxss"});
}