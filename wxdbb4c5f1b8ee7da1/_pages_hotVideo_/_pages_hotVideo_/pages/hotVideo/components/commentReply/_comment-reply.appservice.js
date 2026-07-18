$gwx41_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_2 || [];
function gz$gwx41_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reply'])
Z([3,'main'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'author']],[3,'levelpathBlack']],[1,'']],[[2,'>'],[[6],[[7],[3,'author']],[3,'userLevel']],[1,0]]])
Z([[7],[3,'refComment']])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'refComment']],[3,'deleted']]],[1,'replyTap'],[1,'']])
Z([3,'reply-info'])
Z([[6],[[7],[3,'refComment']],[3,'id']])
Z([[6],[[7],[3,'refComment']],[3,'nick']])
Z(z[0])
Z([3,'body'])
Z(z[3])
Z([3,'footer'])
Z([[7],[3,'ipLocName']])
Z([[2,'!'],[[7],[3,'diy']]])
Z([a,[3,'operate '],[[2,'?:'],[[2,'!'],[[7],[3,'isComShow']]],[1,'m-hide'],[1,'m-flex']]])
Z([[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[1,'']],[[2,'!='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_2=true;
var x=['./pages/hotVideo/components/commentReply/_comment-reply.wxml'];d_[x[0]]={}
d_[x[0]]["reply"]=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
var b=x[0]+':reply'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotVideo/components/commentReply/_comment-reply.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['catchtap',4,'class',1,'data-id',2,'data-nick',3,'data-type',4],[],e,s,gg)
var cF=_n('long-comment')
var hG=_n('view')
_rz(z,hG,'slot',9,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(cF,hG)
_(fE,cF)
_(oD,fE)
}
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',14,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(lK,aL)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oB,cI)
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = [$gwx41_XC_2, './pages/hotVideo/components/commentReply/_comment-reply.wxml'];else __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = $gwx41_XC_2( './pages/hotVideo/components/commentReply/_comment-reply.wxml' );
	