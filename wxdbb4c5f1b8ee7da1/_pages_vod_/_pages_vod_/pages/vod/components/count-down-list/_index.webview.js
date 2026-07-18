$gwx27_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_0 || [];
function gz$gwx27_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSwipe']])
Z([[7],[3,'showSwipePane']])
Z([1,true])
Z([3,'200'])
Z([3,'8000'])
Z([3,'height: 146rpx'])
Z([a,z[2],[3,' ']])
Z([[7],[3,'groupArray']])
Z([3,'group_id'])
Z([[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'isCover',[1,false]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'groupitem'])
Z([3,'item'])
Z(z[7])
Z(z[8])
Z([[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'isCover',[1,true]]],[[8],'hasBorder',[[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'groupArray']],[3,'length']],[1,1]]]]],[[8],'index',[[7],[3,'index']]]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_0=true;
var x=['./pages/vod/components/count-down-list/_index.wxml','_groupitem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_0_1()
var cF=e_[x[0]].i
_ai(cF,x[1],e_,x[0],1,1)
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'swiper',['autoplay',2,'duration',1,'interval',2,'style',3,'vertical',4],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('swiper-item')
var xQ=_v()
_(oP,xQ)
var oR=_oz(z,10,tM,aL,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,9,tM,aL,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],1,267)
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,7,lK,e,s,gg,oJ,'item','index','group_id')
_(oH,cI)
}
oH.wxXCkey=1
}
else{hG.wxVkey=2
var hU=_v()
_(hG,hU)
var oV=function(oX,cW,lY,gg){
var t1=_v()
_(lY,t1)
var e2=_oz(z,15,oX,cW,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,14,oX,cW,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],1,484)
return lY
}
hU.wxXCkey=2
_2z(z,12,oV,e,s,gg,hU,'item','index','group_id')
}
hG.wxXCkey=1
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vod/components/count-down-list/_index.wxml'] = [$gwx27_XC_0, './pages/vod/components/count-down-list/_index.wxml'];else __wxAppCode__['pages/vod/components/count-down-list/_index.wxml'] = $gwx27_XC_0( './pages/vod/components/count-down-list/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/vod/components/count-down-list/_index.wxss'] = setCssToHead([".",[1],"dialog-list-item{padding:",[0,30]," 0}\n.",[1],"dialog-list-item .",[1],"default-avatar{border:1px solid #f1f1f1;border-radius:",[0,45],";display:inline-block;float:left;height:",[0,80],";overflow:hidden;vertical-align:middle;width:",[0,80],"}\n.",[1],"dialog-list-item .",[1],"default-avatar .",[1],"dialog-list-item-img{display:inline-block;height:",[0,84],";margin-left:",[0,-2],";margin-top:",[0,-2],";width:",[0,84],"}\n.",[1],"dialog-list-item .",[1],"item-content{margin:0 0 0 ",[0,96],";overflow:hidden}\n.",[1],"dialog-list-item .",[1],"item-content .",[1],"item-content-header{display:inline-block;float:left;font-size:",[0,28],";line-height:",[0,80],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,180],"}\n.",[1],"dialog-list-item .",[1],"item-content .",[1],"text-container{color:#666;float:right;font-size:",[0,24],";margin-right:",[0,20],";padding-top:",[0,8],"}\n.",[1],"dialog-list-item .",[1],"item-content .",[1],"group-btn{border:1px solid #f03d37;border-radius:",[0,30],";color:#f03d37;float:right;font-size:",[0,24],";line-height:",[0,56],";margin-top:",[0,12],";padding:0;text-align:center;width:",[0,126],"}\n.",[1],"dialog-list-item .",[1],"item-content .",[1],"group-btn.",[1],"share-btn{background-color:#f03d37!important}\n.",[1],"dialog-list-item .",[1],"item-content .",[1],"item-content-time{padding:",[0,16]," 0 0;width:",[0,180],"}\n.",[1],"dialog-list-item.",[1],"border-bottom{position:relative}\n.",[1],"dialog-list-item.",[1],"border-bottom::after{background-color:#f1f1f1;bottom:0;content:\x22\x22;display:block;height:1px;left:0;position:absolute;width:100%}\n",],undefined,{path:"./pages/vod/components/count-down-list/_index.wxss"});
}