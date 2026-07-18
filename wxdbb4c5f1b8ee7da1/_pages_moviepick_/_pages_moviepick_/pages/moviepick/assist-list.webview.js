$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z(z[0])
Z([3,'h1'])
Z([3,'已助力好友'])
Z([[2,'<'],[[6],[[7],[3,'assistRecords']],[3,'length']],[1,1]])
Z([3,'empty-list-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/moviepick/empty-list@2x.png'])
Z([3,'empty-list-text'])
Z([3,'暂时没召唤到好友，快去邀请吧'])
Z([[7],[3,'assistRecords']])
Z([3,'assist-record-item'])
Z([3,'avatar-url'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'nick-name'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'assistDate']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./pages/moviepick/assist-list.wxml','components/_header.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var cF=e_[x[0]].i
var hG=e_[x[0]].j
_ai(cF,x[1],e_,x[0],1,1)
var oH=_v()
_(r,oH)
var cI=_oz(z,0,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK={}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,52)
var aL=_n('view')
_rz(z,aL,'class',1,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',2,e,s,gg)
var bO=_n('text')
_rz(z,bO,'class',3,e,s,gg)
var oP=_oz(z,4,e,s,gg)
_(bO,oP)
_(eN,bO)
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
var xQ=_n('view')
var oR=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(xQ,oR)
var fS=_n('text')
_rz(z,fS,'class',8,e,s,gg)
var cT=_oz(z,9,e,s,gg)
_(fS,cT)
_(xQ,fS)
_(tM,xQ)
}
else{tM.wxVkey=2
var hU=_n('view')
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('view')
_rz(z,e2,'class',11,lY,oX,gg)
var b3=_mz(z,'image',['class',12,'src',1],[],lY,oX,gg)
_(e2,b3)
var o4=_n('view')
_rz(z,o4,'class',14,lY,oX,gg)
var x5=_oz(z,15,lY,oX,gg)
_(o4,x5)
_(e2,o4)
var o6=_n('view')
_rz(z,o6,'class',16,lY,oX,gg)
var f7=_oz(z,17,lY,oX,gg)
_(o6,f7)
_(e2,o6)
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,10,cW,e,s,gg,oV,'item','index','')
_(tM,hU)
}
tM.wxXCkey=1
_(r,aL)
_ic(x[2],e_,x[0],e,s,r,gg);
cF.pop()
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/assist-list.wxml'] = [$gwx6_XC_0, './pages/moviepick/assist-list.wxml'];else __wxAppCode__['pages/moviepick/assist-list.wxml'] = $gwx6_XC_0( './pages/moviepick/assist-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/moviepick/assist-list.wxss'] = setCssToHead([[2,"./pages/moviepick/components/_header.wxss"],".",[1],"assist-record-item{border-bottom:",[0,1]," solid #ffe9c4;color:#9a6c5a;display:-webkit-flex;display:flex;height:",[0,112],";margin:0 ",[0,33],"}\n.",[1],"assist-record-item .",[1],"avatar-url{border-radius:",[0,50],";height:",[0,50],";margin:",[0,31]," ",[0,27]," ",[0,31]," 0;width:",[0,50],"}\n.",[1],"assist-record-item .",[1],"nick-name,.",[1],"assist-record-item .",[1],"time{font-size:",[0,26],";font-weight:400;line-height:",[0,12],";line-height:",[0,112],"}\n.",[1],"assist-record-item .",[1],"nick-name{-webkit-flex:1;flex:1}\n",],undefined,{path:"./pages/moviepick/assist-list.wxss"});
}