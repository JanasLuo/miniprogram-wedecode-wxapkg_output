$gwx79_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_0 || [];
function gz$gwx79_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'taskId']],[[7],[3,'source']]],[[7],[3,'migrateInfo']]])
Z([3,'migrate_page_container'])
Z([3,'migratePopupClose'])
Z([[7],[3,'migrateInfo']])
Z([[7],[3,'source']])
Z([[7],[3,'taskId']])
Z([3,'page'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_0=true;
var x=['./pages/migrate/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_0_1()
var oB=e_[x[0]].i
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',1,e,s,gg)
var fE=_mz(z,'migrate-popup',['bind:migratePopupClose',2,'migrateInfo',1,'source',2,'taskId',3,'type',4],[],e,s,gg)
_(oD,fE)
_(xC,oD)
}
_ai(oB,x[1],e_,x[0],4,2)
var cF=_v()
_(r,cF)
var hG=_oz(z,8,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],5,14)
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/migrate/index.wxml'] = [$gwx79_XC_0, './pages/migrate/index.wxml'];else __wxAppCode__['pages/migrate/index.wxml'] = $gwx79_XC_0( './pages/migrate/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/migrate/index.wxss'] = setCssToHead([".",[1],"toast{position:fixed;left:",[0,175],";top:50%;-webkit-transform:translateY(-61.8%);transform:translateY(-61.8%);z-index:9999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;box-sizing:border-box;padding:15px;width:",[0,400],";border-radius:5px;background:rgba(0,0,0,.7)}\n.",[1],"toast.",[1],"active{width:",[0,600],";left:",[0,85],"}\n.",[1],"toast wx-icon{margin-bottom:10px}\n.",[1],"toast wx-text,.",[1],"toast wx-view{word-break:break-all;font-size:14px;color:#fff}\n.",[1],"toast wx-text{width:100%;text-align:center}\n.",[1],"migrate_page_container{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/migrate/index.wxss:1:493)",{path:"./pages/migrate/index.wxss"});
}