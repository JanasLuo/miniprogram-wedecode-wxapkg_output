$gwx16_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_32 || [];
function gz$gwx16_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'lightList']],[3,'length']],[1,0]])
Z([3,'light'])
Z([a,[3,'light-title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'light-title-text'])
Z([a,[[2,'||'],[[7],[3,'brightName']],[1,'演唱会亮点']]])
Z([3,'light-content'])
Z([3,'item'])
Z([[7],[3,'lightList']])
Z([[7],[3,'index']])
Z([3,'light-content-list'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/'],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'@3x.png']])
Z([3,'light-content-list-item'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'subtitle'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_32=true;
var x=['./pages/show/detail/components/light/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_32_1()
var hE5=_v()
_(r,hE5)
if(_oz(z,0,e,s,gg)){hE5.wxVkey=1
var oF5=_n('view')
_rz(z,oF5,'class',1,e,s,gg)
var cG5=_n('view')
_rz(z,cG5,'class',2,e,s,gg)
var oH5=_n('text')
_rz(z,oH5,'class',3,e,s,gg)
var lI5=_oz(z,4,e,s,gg)
_(oH5,lI5)
_(cG5,oH5)
_(oF5,cG5)
var aJ5=_n('view')
_rz(z,aJ5,'class',5,e,s,gg)
var tK5=_v()
_(aJ5,tK5)
var eL5=function(oN5,bM5,xO5,gg){
var fQ5=_n('view')
_rz(z,fQ5,'class',9,oN5,bM5,gg)
var cR5=_n('image')
_rz(z,cR5,'src',10,oN5,bM5,gg)
_(fQ5,cR5)
var hS5=_n('view')
_rz(z,hS5,'class',11,oN5,bM5,gg)
var oT5=_n('view')
_rz(z,oT5,'class',12,oN5,bM5,gg)
var cU5=_oz(z,13,oN5,bM5,gg)
_(oT5,cU5)
_(hS5,oT5)
var oV5=_n('view')
_rz(z,oV5,'class',14,oN5,bM5,gg)
var lW5=_oz(z,15,oN5,bM5,gg)
_(oV5,lW5)
_(hS5,oV5)
_(fQ5,hS5)
_(xO5,fQ5)
return xO5
}
tK5.wxXCkey=2
_2z(z,7,eL5,e,s,gg,tK5,'item','index','{{index}}')
_(oF5,aJ5)
_(hE5,oF5)
}
hE5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/light/index.wxml'] = [$gwx16_XC_32, './pages/show/detail/components/light/index.wxml'];else __wxAppCode__['pages/show/detail/components/light/index.wxml'] = $gwx16_XC_32( './pages/show/detail/components/light/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/light/index.wxss'] = setCssToHead([".",[1],"light{background:#fff;border-bottom:none;border-top:none;padding-bottom:",[0,20],"}\n.",[1],"light,.",[1],"light-title{box-sizing:border-box;color:#333}\n.",[1],"light-title{-webkit-align-items:center;align-items:center;border:0;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"light-title.",[1],"category{padding-top:",[0,20],"}\n.",[1],"light-title.",[1],"category .",[1],"light-title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"light-title-text{color:#333;font-size:",[0,34],";font-weight:700}\n.",[1],"light-content{background:#fcf4ec url(https://s0.pipi.cn/wxapp/images/show/newDetail/line@2x.png)no-repeat 100% 0;background-size:",[0,220]," ",[0,180],";border-radius:",[0,12],";color:#666;display:block;font-size:",[0,28],";margin:",[0,20]," ",[0,30],";padding:",[0,50]," ",[0,60],"}\n.",[1],"light-content-list{margin-top:",[0,40],";position:relative}\n.",[1],"light-content-list:first-child{margin-top:0}\n.",[1],"light-content-list wx-image{float:left;height:",[0,80],";width:",[0,60],"}\n.",[1],"light-content-list-item{margin-left:",[0,80],"}\n.",[1],"light-content-list-item .",[1],"title{color:#111;font-size:",[0,30],";font-weight:500}\n.",[1],"light-content-list-item .",[1],"subtitle{color:#666;font-size:",[0,26],";font-weight:400;line-height:",[0,38],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/light/index.wxss:1:948)",{path:"./pages/show/detail/components/light/index.wxss"});
}