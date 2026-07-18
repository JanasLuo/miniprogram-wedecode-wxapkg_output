$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z(z[0])
Z([3,'h1'])
Z([3,'我的奖品'])
Z([[2,'<'],[[6],[[7],[3,'drawAwardRecords']],[3,'length']],[1,1]])
Z([3,'empty-list-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/moviepick/empty-list@2x.png'])
Z([3,'empty-list-text'])
Z([3,'暂时没抽到奖品，快去邀请好友抽奖吧'])
Z([[7],[3,'drawAwardRecords']])
Z([3,'prize-item'])
Z([3,'avatar-url'])
Z([3,'https://s0.pipi.cn/wxapp/images/moviepick/coupon@2x.png'])
Z([3,'nick-name'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'drawDate']]])
Z([3,'tip'])
Z([3,'已放入 我的-优惠券 中'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./pages/moviepick/prize-list.wxml','components/_header.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var hCE=e_[x[0]].i
var oDE=e_[x[0]].j
_ai(hCE,x[1],e_,x[0],1,1)
var cEE=_v()
_(r,cEE)
var oFE=_oz(z,0,e,s,gg)
var lGE=_gd(x[0],oFE,e_,d_)
if(lGE){
var aHE={}
var cur_globalf=gg.f
cEE.wxXCkey=3
lGE(aHE,aHE,cEE,gg)
gg.f=cur_globalf
}
else _w(oFE,x[0],1,52)
var tIE=_n('view')
_rz(z,tIE,'class',1,e,s,gg)
var bKE=_n('view')
_rz(z,bKE,'class',2,e,s,gg)
var oLE=_n('text')
_rz(z,oLE,'class',3,e,s,gg)
var xME=_oz(z,4,e,s,gg)
_(oLE,xME)
_(bKE,oLE)
_(tIE,bKE)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,5,e,s,gg)){eJE.wxVkey=1
var oNE=_n('view')
var fOE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oNE,fOE)
var cPE=_n('text')
_rz(z,cPE,'class',8,e,s,gg)
var hQE=_oz(z,9,e,s,gg)
_(cPE,hQE)
_(oNE,cPE)
_(eJE,oNE)
}
else{eJE.wxVkey=2
var oRE=_n('view')
var cSE=_v()
_(oRE,cSE)
var oTE=function(aVE,lUE,tWE,gg){
var bYE=_n('view')
_rz(z,bYE,'class',11,aVE,lUE,gg)
var oZE=_mz(z,'image',['class',12,'src',1],[],aVE,lUE,gg)
_(bYE,oZE)
var x1E=_n('view')
_rz(z,x1E,'class',14,aVE,lUE,gg)
var o2E=_oz(z,15,aVE,lUE,gg)
_(x1E,o2E)
_(bYE,x1E)
var f3E=_n('view')
_rz(z,f3E,'class',16,aVE,lUE,gg)
var c4E=_oz(z,17,aVE,lUE,gg)
_(f3E,c4E)
_(bYE,f3E)
_(tWE,bYE)
return tWE
}
cSE.wxXCkey=2
_2z(z,10,oTE,e,s,gg,cSE,'item','index','')
var h5E=_n('view')
_rz(z,h5E,'class',18,e,s,gg)
var o6E=_oz(z,19,e,s,gg)
_(h5E,o6E)
_(oRE,h5E)
_(eJE,oRE)
}
eJE.wxXCkey=1
_(r,tIE)
_ic(x[2],e_,x[0],e,s,r,gg);
hCE.pop()
oDE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/prize-list.wxml'] = [$gwx6_XC_3, './pages/moviepick/prize-list.wxml'];else __wxAppCode__['pages/moviepick/prize-list.wxml'] = $gwx6_XC_3( './pages/moviepick/prize-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/moviepick/prize-list.wxss'] = setCssToHead([[2,"./pages/moviepick/components/_header.wxss"],".",[1],"prize-item{border-bottom:",[0,1]," solid #ffe9c4;color:#9a6c5a;display:-webkit-flex;display:flex;height:",[0,112],";margin:0 ",[0,33],"}\n.",[1],"prize-item .",[1],"avatar-url{height:",[0,40],";margin:",[0,36]," ",[0,27]," ",[0,36]," 0;width:",[0,50],"}\n.",[1],"prize-item .",[1],"nick-name,.",[1],"prize-item .",[1],"time{font-size:",[0,26],";font-weight:400;line-height:",[0,12],";line-height:",[0,112],"}\n.",[1],"prize-item .",[1],"nick-name{-webkit-flex:1;flex:1}\n.",[1],"tip{background:#fbeed7;border-radius:25px;color:#9a6c5a;font-size:",[0,26],";font-weight:400;height:",[0,50],";line-height:",[0,50],";margin:",[0,56]," auto;text-align:center;width:",[0,316],"}\n",],undefined,{path:"./pages/moviepick/prize-list.wxss"});
}