$gwx35_XC_216=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_216 || [];
function gz$gwx35_XC_216_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_216_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_216_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_216_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-wrapper'])
Z([3,'m-module'])
Z([3,'m-title'])
Z([a,[3,' 选择房间数（最多可选'],[[6],[[7],[3,'people']],[3,'maxNum']],[3,'间） ']])
Z([3,'m-item'])
Z([3,' 房间数 '])
Z([3,'addNum'])
Z([3,'reduceNum'])
Z([3,'num-picker'])
Z([3,'people'])
Z([[6],[[7],[3,'people']],[3,'maxNum']])
Z([[6],[[7],[3,'people']],[3,'minNum']])
Z([[6],[[7],[3,'people']],[3,'selectedNum']])
Z(z[1])
Z(z[2])
Z([a,[3,' 每间人数（最多可选'],[[7],[3,'maxCapacity']],[3,'人） ']])
Z(z[4])
Z([3,' 成人 '])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'noChildren'])
Z([[6],[[7],[3,'noChildren']],[3,'curMaxNum']])
Z([[6],[[7],[3,'noChildren']],[3,'minNum']])
Z([[6],[[7],[3,'noChildren']],[3,'selectedNum']])
Z(z[4])
Z([3,' 儿童 '])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'children'])
Z([[6],[[7],[3,'children']],[3,'curMaxNum']])
Z([[6],[[7],[3,'children']],[3,'minNum']])
Z([[6],[[7],[3,'children']],[3,'selectedNum']])
Z([3,'group'])
Z([[7],[3,'ageGroups']])
Z([3,'value'])
Z(z[4])
Z([3,'ageSelect'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'group']],[3,'items']])
Z([3,'desc'])
Z([[6],[[7],[3,'group']],[3,'selectedValue']])
Z([a,[3,' 儿童'],[[2,'+'],[[7],[3,'index']],[1,1]],[3,' ']])
Z([a,[3,'m-right '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'group']],[3,'selectedValue']],[[2,'-'],[1,1]]],[1,'strong-tips'],[1,'']]])
Z([a,z[43][3],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'group']],[3,'selectedValue']],[[2,'-'],[1,1]]],[1,'请选择儿童年龄'],[[6],[[6],[[6],[[7],[3,'group']],[3,'items']],[[6],[[7],[3,'group']],[3,'selectedValue']]],[3,'desc']]],z[43][3]])
Z([3,'m-arrow'])
Z([[7],[3,'visibleAddBed']])
Z([3,'addBedHandler'])
Z(z[4])
Z([3,' 尽量安排加床 '])
Z([a,[3,'m-radio '],[[2,'?:'],[[7],[3,'addBed']],[1,'m-active'],[1,'']]])
Z([[2,'&&'],[[7],[3,'visibleAddBed']],[[7],[3,'ExtraBedNote']]])
Z([3,'text-tips'])
Z([a,z[43][3],[[7],[3,'ExtraBedNote']],z[43][3]])
Z([3,'confirm'])
Z([3,'confirm-btn'])
Z([3,'完成'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_216_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_216_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_216=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_216=true;
var x=['./hotel/pages/roomPicker/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_216_1()
var tQFF=_n('view')
_rz(z,tQFF,'class',0,e,s,gg)
var bSFF=_n('view')
_rz(z,bSFF,'class',1,e,s,gg)
var oTFF=_n('view')
_rz(z,oTFF,'class',2,e,s,gg)
var xUFF=_oz(z,3,e,s,gg)
_(oTFF,xUFF)
_(bSFF,oTFF)
var oVFF=_n('view')
_rz(z,oVFF,'class',4,e,s,gg)
var fWFF=_oz(z,5,e,s,gg)
_(oVFF,fWFF)
var cXFF=_mz(z,'num-picker',['bind:addnum',6,'bind:reducenum',1,'class',2,'data-type',3,'maxNum',4,'minNum',5,'selectedNum',6],[],e,s,gg)
_(oVFF,cXFF)
_(bSFF,oVFF)
_(tQFF,bSFF)
var hYFF=_n('view')
_rz(z,hYFF,'class',13,e,s,gg)
var c1FF=_n('view')
_rz(z,c1FF,'class',14,e,s,gg)
var o2FF=_oz(z,15,e,s,gg)
_(c1FF,o2FF)
_(hYFF,c1FF)
var l3FF=_n('view')
_rz(z,l3FF,'class',16,e,s,gg)
var a4FF=_oz(z,17,e,s,gg)
_(l3FF,a4FF)
var t5FF=_mz(z,'num-picker',['bind:addnum',18,'bind:reducenum',1,'class',2,'data-type',3,'maxNum',4,'minNum',5,'selectedNum',6],[],e,s,gg)
_(l3FF,t5FF)
_(hYFF,l3FF)
var e6FF=_n('view')
_rz(z,e6FF,'class',25,e,s,gg)
var b7FF=_oz(z,26,e,s,gg)
_(e6FF,b7FF)
var o8FF=_mz(z,'num-picker',['bind:addnum',27,'bind:reducenum',1,'class',2,'data-type',3,'maxNum',4,'minNum',5,'selectedNum',6],[],e,s,gg)
_(e6FF,o8FF)
_(hYFF,e6FF)
var x9FF=_v()
_(hYFF,x9FF)
var o0FF=function(cBGF,fAGF,hCGF,gg){
var cEGF=_n('view')
_rz(z,cEGF,'class',37,cBGF,fAGF,gg)
var oFGF=_mz(z,'picker',['bindchange',38,'data-index',1,'range',2,'rangeKey',3,'value',4],[],cBGF,fAGF,gg)
var lGGF=_oz(z,43,cBGF,fAGF,gg)
_(oFGF,lGGF)
var aHGF=_n('view')
_rz(z,aHGF,'class',44,cBGF,fAGF,gg)
var tIGF=_oz(z,45,cBGF,fAGF,gg)
_(aHGF,tIGF)
var eJGF=_n('view')
_rz(z,eJGF,'class',46,cBGF,fAGF,gg)
_(aHGF,eJGF)
_(oFGF,aHGF)
_(cEGF,oFGF)
_(hCGF,cEGF)
return hCGF
}
x9FF.wxXCkey=4
_2z(z,35,o0FF,e,s,gg,x9FF,'group','index','value')
var oZFF=_v()
_(hYFF,oZFF)
if(_oz(z,47,e,s,gg)){oZFF.wxVkey=1
var bKGF=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
var oLGF=_oz(z,50,e,s,gg)
_(bKGF,oLGF)
var xMGF=_n('view')
_rz(z,xMGF,'class',51,e,s,gg)
_(bKGF,xMGF)
_(oZFF,bKGF)
}
oZFF.wxXCkey=1
_(tQFF,hYFF)
var eRFF=_v()
_(tQFF,eRFF)
if(_oz(z,52,e,s,gg)){eRFF.wxVkey=1
var oNGF=_n('view')
_rz(z,oNGF,'class',53,e,s,gg)
var fOGF=_oz(z,54,e,s,gg)
_(oNGF,fOGF)
_(eRFF,oNGF)
}
var cPGF=_mz(z,'button',['bindtap',55,'class',1],[],e,s,gg)
var hQGF=_oz(z,57,e,s,gg)
_(cPGF,hQGF)
_(tQFF,cPGF)
eRFF.wxXCkey=1
_(r,tQFF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_216";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_216();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/roomPicker/index.wxml'] = [$gwx35_XC_216, './hotel/pages/roomPicker/index.wxml'];else __wxAppCode__['hotel/pages/roomPicker/index.wxml'] = $gwx35_XC_216( './hotel/pages/roomPicker/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/pages/roomPicker/index.wxss'] = setCssToHead(["body{background-color:#f3f5f7;height:100%}\n.",[1],"m-wrapper{font-size:",[0,28],"}\n.",[1],"m-module{background-color:#fff;margin:",[0,20]," 0}\n.",[1],"m-title{color:#595959;padding:",[0,20]," 0 ",[0,10]," ",[0,32],"}\n.",[1],"m-item{border-bottom:",[0,1]," solid #e5e8e9;margin-left:",[0,32],";padding:",[0,36]," 0;position:relative}\n.",[1],"m-item .",[1],"num-picker{position:absolute;right:",[0,32],";top:",[0,8],"}\n.",[1],"m-item:last-of-type{border-bottom:0}\n.",[1],"confirm-btn{background-image:linear-gradient(45deg,#f9504c,#fb653d);border-radius:4px;color:#fff;margin:",[0,40]," auto;width:",[0,686],"}\n.",[1],"m-right{padding-right:",[0,40],";position:absolute;right:",[0,32],";top:",[0,36],"}\n.",[1],"m-arrow{background-image:url(\x22https://p1.meituan.net/travelcube/4dd77d6dbf44542f57fc8b946d97cccb186.png\x22);background-size:",[0,36]," ",[0,36],";color:#999;height:",[0,36],";margin-top:",[0,-16],";right:0;width:",[0,36],"}\n.",[1],"m-arrow,.",[1],"m-radio{background-repeat:no-repeat;position:absolute;top:50%}\n.",[1],"m-radio{background-image:url(\x22https://p0.meituan.net/travelcube/18bf1e598cb2e7e83f1ff24911a7726b444.png\x22);background-position:",[0,-100]," ",[0,-100],";background-size:0;border:",[0,1]," solid #b7b8b7;border-radius:",[0,18],";height:",[0,35],";margin-top:",[0,-18],";overflow:hidden;right:",[0,36],";width:",[0,35],"}\n.",[1],"m-radio.",[1],"m-active{background-position:0 0;background-size:contain;border:0;height:",[0,36],";width:",[0,36],"}\n.",[1],"text-tips{color:#595959;font-size:",[0,24],";margin:",[0,32],"}\n.",[1],"strong-tips{color:#f9504c}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./hotel/pages/roomPicker/index.wxss:1:1)",{path:"./hotel/pages/roomPicker/index.wxss"});
}