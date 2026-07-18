$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'choose-cinema-page'])
Z([3,'no-location'])
Z([3,'no-location-img'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1687262288238-nolocation.png'])
Z([3,'tip-text'])
Z([a,[[2,'?:'],[[7],[3,'locationError']],[1,'无法获取您的位置'],[1,'定位服务未开启']]])
Z(z[4])
Z([a,[[2,'?:'],[[7],[3,'locationError']],[1,'请检查网络情况或选择影院'],[1,'无法获取到您附近的影院']]])
Z([[2,'!'],[[7],[3,'locationError']]])
Z([3,'openLocation'])
Z([3,'open-location choose-btn'])
Z([3,'开启定位'])
Z([3,'onCinemaListModalShow'])
Z([3,'choose-cinema choose-btn'])
Z([3,'选择影院'])
Z([[7],[3,'showCinemaListModal']])
Z([3,'onCinemaListDataUpdate'])
Z([3,'onCinemaListModalHide'])
Z([[7],[3,'cinemaId']])
Z([[7],[3,'cinemaList']])
Z([[7],[3,'investmentId']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./pages/dealsub/choose-cinema.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var oB=e_[x[0]].j
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(hG,oH)
_(oD,hG)
var cI=_n('view')
_rz(z,cI,'class',4,e,s,gg)
var oJ=_oz(z,5,e,s,gg)
_(cI,oJ)
_(oD,cI)
var lK=_n('view')
_rz(z,lK,'class',6,e,s,gg)
var aL=_oz(z,7,e,s,gg)
_(lK,aL)
_(oD,lK)
var fE=_v()
_(oD,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
var tM=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var eN=_oz(z,11,e,s,gg)
_(tM,eN)
_(fE,tM)
}
var bO=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var oP=_oz(z,14,e,s,gg)
_(bO,oP)
_(oD,bO)
var cF=_v()
_(oD,cF)
if(_oz(z,15,e,s,gg)){cF.wxVkey=1
var xQ=_mz(z,'cinema-list-modal',['bind:cinemaListDataUpdate',16,'bind:cinemaListModalHide',1,'cinemaId',2,'cinemaList',3,'investmentId',4],[],e,s,gg)
_(cF,xQ)
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,21,e,s,gg)){xC.wxVkey=1
var oR=_mz(z,'yoda-slider',['bind:sliderEvent',22,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(xC,oR)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/dealsub/choose-cinema.wxml'] = [$gwx5_XC_0, './pages/dealsub/choose-cinema.wxml'];else __wxAppCode__['pages/dealsub/choose-cinema.wxml'] = $gwx5_XC_0( './pages/dealsub/choose-cinema.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/dealsub/choose-cinema.wxss'] = setCssToHead([".",[1],"choose-cinema-page .",[1],"no-location{height:",[0,300],";margin:",[0,382]," auto ",[0,4],";width:",[0,300],"}\n.",[1],"choose-cinema-page .",[1],"no-location .",[1],"no-location-img{background-size:contain;height:100%;width:100%}\n.",[1],"choose-cinema-page .",[1],"tip-text{color:#333;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;letter-spacing:0;line-height:",[0,42],";text-align:center}\n.",[1],"choose-cinema-page .",[1],"choose-btn{border-radius:",[0,44],";font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;margin:0 auto;padding:",[0,22]," 0;text-align:center;width:",[0,432],"}\n.",[1],"choose-cinema-page .",[1],"open-location{background:#f03d37;color:#fff;margin-top:",[0,84],"}\n.",[1],"choose-cinema-page .",[1],"choose-cinema{background:#fff;color:#333;margin-top:",[0,48],"}\n",],undefined,{path:"./pages/dealsub/choose-cinema.wxss"});
}