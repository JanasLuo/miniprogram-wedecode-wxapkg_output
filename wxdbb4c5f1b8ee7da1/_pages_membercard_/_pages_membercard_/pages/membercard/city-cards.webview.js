$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'city-cards-page '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z([[7],[3,'cards']])
Z([3,'onTapNavi'])
Z([[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'from',[[7],[3,'from']]]],[[8],'card',[[7],[3,'item']]]])
Z([3,'newMembercard2'])
Z([[2,'==='],[[6],[[7],[3,'cards']],[3,'length']],[1,0]])
Z([3,'error-page middle-center-page'])
Z([3,'profile-empty'])
Z([3,'https://s0.pipi.cn/wxapp/images/profile-empty.png'])
Z([3,'title'])
Z([3,'该城市暂不支持影城卡'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./pages/membercard/city-cards.wxml','_card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var lIC=e_[x[0]].i
var aJC=e_[x[0]].j
_ai(lIC,x[1],e_,x[0],1,1)
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_n('navigator')
_rz(z,hSC,'catchtap',2,oPC,xOC,gg)
var oTC=_v()
_(hSC,oTC)
var cUC=_oz(z,4,oPC,xOC,gg)
var oVC=_gd(x[0],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,3,oPC,xOC,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[0],1,162)
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=2
_2z(z,1,oNC,e,s,gg,bMC,'item','index','')
_(r,eLC)
var tKC=_v()
_(r,tKC)
if(_oz(z,5,e,s,gg)){tKC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',6,e,s,gg)
var tYC=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(aXC,tYC)
var eZC=_n('text')
_rz(z,eZC,'class',9,e,s,gg)
var b1C=_oz(z,10,e,s,gg)
_(eZC,b1C)
_(aXC,eZC)
_(tKC,aXC)
}
_ic(x[2],e_,x[0],e,s,r,gg);
tKC.wxXCkey=1
lIC.pop()
aJC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/city-cards.wxml'] = [$gwx10_XC_2, './pages/membercard/city-cards.wxml'];else __wxAppCode__['pages/membercard/city-cards.wxml'] = $gwx10_XC_2( './pages/membercard/city-cards.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/membercard/city-cards.wxss'] = setCssToHead([[2,"./pages/membercard/_card.wxss"],".",[1],"iphonex{padding-bottom:30px}\n.",[1],"city-cards-page{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"city-cards-page .",[1],"membercard2{height:",[0,272],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/membercard/city-cards.wxss:1:492)",{path:"./pages/membercard/city-cards.wxss"});
}