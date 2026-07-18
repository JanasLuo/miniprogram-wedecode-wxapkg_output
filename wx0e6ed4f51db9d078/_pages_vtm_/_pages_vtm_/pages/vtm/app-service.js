var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/vtm/index/components/askList/askList',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/vtm/index/components/beforeDeparture/beforeDeparture',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/vtm/index/components/guideInfo/guideInfo',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/vtm/index/components/method/method',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/vtm/index/index',{"navigationBarTitleText":"微领队","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#fff","navigationStyle":"custom","usingComponents":{"guide-info":"./components/guideInfo/guideInfo","before-beparture":"./components/beforeDeparture/beforeDeparture","method":"./components/method/method","ask-list":"./components/askList/askList","waterfall":"../../../commonComponent/cwaterfall/cwaterfall","waterfall-placeholder":"../../../cwx/component/cwaterfall/cwaterfall","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"waterfall":"waterfall-placeholder"}});__wxCodeSpace__.addComponentStaticConfig('pages/vtm/webview/webview',{"navigationBarTextStyle":"white","navigationBarBackgroundColor":"#fff","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/vtm/chunk_0",["pages/vtm/index/components/askList/askList","pages/vtm/index/components/beforeDeparture/beforeDeparture","pages/vtm/index/components/guideInfo/guideInfo","pages/vtm/index/components/method/method","pages/vtm/index/index"]);__wxCodeSpace__.initializeCodeChunk("pages/vtm/chunk_1",["pages/vtm/webview/webview"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx47 || [];
__WXML_GLOBAL__.ops_set.$gwx47=z;
__WXML_GLOBAL__.ops_init.$gwx47=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx47();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vtm/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.judgeProtect=function(o,t){wx.j("3n7"),"1"===wx.getStorageSync("PERSONAL_INFO_AUTHORIZATION_CACHE")||"2"===wx.getStorageSync("PERSONAL_INFO_AUTHORIZATION_CACHE")?(console.log("vtmmmm原来就同意过"),o&&o()):e.cwx.Observer.addObserverForKey("privacy_authorize",(function(e){wx.j("WOU"),e.agree?(console.log("vtmmmm用户同意"),o&&o()):(console.log("vtmmmm用户不同意"),wx.exitMiniProgram({success:function(){},fail:function(){},complete:function(){}}))}))},exports.sendExposeData=function(e){wx.j("u0N");var o=e.exposeData;return console.log(o,"options.exposeData"),{exposeData:o}};var e=require("../../../cwx/cwx.js");
},{isPage:false,isComponent:false,currentFile:'pages/vtm/utils/index.js'});$gwx47_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_0 || [];
function gz$gwx47_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'askListSuccess']])
Z([[7],[3,'askListAppUrl']])
Z([[7],[3,'askListLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_1
}
function gz$gwx47_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'weatherSuccess']],[[7],[3,'beforeDepartureSuccess']]])
Z([a,[3,'xqs_container '],[[2,'?:'],[[7],[3,'noGuideInfo']],[1,'no_guide_xqs_container'],[1,'']]])
Z([[7],[3,'weatherSuccess']])
Z([3,'weatherJump'])
Z([3,'xqs_weather_content'])
Z([3,'xqs_weather_tip'])
Z([[2,'||'],[[6],[[7],[3,'weatherInfo']],[3,'nTem']],[[6],[[7],[3,'weatherInfo']],[3,'dTem']]])
Z([[6],[[7],[3,'weatherInfo']],[3,'wName']])
Z([[6],[[7],[3,'weatherInfo']],[3,'alarmDesciption']])
Z([[6],[[7],[3,'weatherInfo']],[3,'tripTips']])
Z([[7],[3,'beforeDepartureSuccess']])
Z([[2,'||'],[[7],[3,'beforeDepartureLoading']],[[7],[3,'weatherLoading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_2
}
function gz$gwx47_XC_0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_3)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_3
__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'guideSuccess']])
Z([3,'guideIdJump'])
Z([3,'team_container'])
Z([[6],[[7],[3,'guideBasicInfo']],[3,'logoImgUrl']])
Z([3,'team_info'])
Z([3,'team_name'])
Z([[6],[[7],[3,'guideBasicInfo']],[3,'name']])
Z([[6],[[7],[3,'guideBasicInfo']],[3,'homeH5Url']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideCityTop']]],[[6],[[7],[3,'guideBasicInfo']],[3,'cityTopInfo']]])
Z([[7],[3,'orderAmount']])
Z([[6],[[7],[3,'guideBasicInfo']],[3,'commentCount']])
Z([[7],[3,'guideLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_3);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_3
}
function gz$gwx47_XC_0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_4)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_4
__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'methodSuccess']])
Z([[6],[[7],[3,'methodInfo']],[3,'bookInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_4);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_4
}
function gz$gwx47_XC_0_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_5)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_5
__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'getWaterfallListMore'])
Z([3,'scroll-container'])
Z(z[0])
Z([3,'100'])
Z([3,'true'])
Z([a,[3,'margin-top: '],[[2,'-'],[[7],[3,'safeAreaHeight']],[[7],[3,'scrollHeight']]],[3,'px; height: '],[[7],[3,'scrollHeight']],[3,'px']])
Z([a,[3,'content '],[[2,'?:'],[[2,'||'],[[7],[3,'guideSuccess']],[[7],[3,'guideLoading']]],[1,''],[1,'no_guide_info']]])
Z([[7],[3,'guideBasicInfo']])
Z([[7],[3,'guideLoading']])
Z([[7],[3,'guideSuccess']])
Z([[7],[3,'hideCityTop']])
Z([[7],[3,'orderAmount']])
Z([[7],[3,'ubtInfo']])
Z([[7],[3,'beforeDepartureList']])
Z([[7],[3,'beforeDepartureLoading']])
Z([[7],[3,'beforeDepartureSuccess']])
Z([[7],[3,'gs_cid']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'guideSuccess']],[[7],[3,'guideLoading']]],[1,false],[1,true]])
Z(z[13])
Z([[7],[3,'weatherInfo']])
Z([[7],[3,'weatherLoading']])
Z([[7],[3,'weatherSuccess']])
Z(z[17])
Z([[7],[3,'methodInfo']])
Z([[7],[3,'methodLoading']])
Z([[7],[3,'methodSuccess']])
Z(z[13])
Z([[7],[3,'askList']])
Z([[7],[3,'askListAppUrl']])
Z([[7],[3,'askListLoading']])
Z([[7],[3,'askListSuccess']])
Z(z[13])
Z([3,'find_container'])
Z([[7],[3,'showTab']])
Z([3,'getWaterfallRef0'])
Z([3,'margin-bottom: 84rpx'])
Z([3,'waterfall_container'])
Z([[7],[3,'extraJsonString1']])
Z([[7],[3,'globalInfo']])
Z([3,'waterfall1'])
Z(z[5])
Z([1,'miniguide'])
Z(z[34])
Z([3,'getWaterfallRef1'])
Z(z[36])
Z(z[37])
Z([[7],[3,'extraJsonString2']])
Z(z[5])
Z([1,'guideteam'])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_0_5);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_0_5
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_0=true;
var x=['./pages/vtm/index/components/askList/askList.wxml','./pages/vtm/index/components/beforeDeparture/beforeDeparture.wxml','./pages/vtm/index/components/guideInfo/guideInfo.wxml','./pages/vtm/index/components/method/method.wxml','./pages/vtm/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
else if(_oz(z,2,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx47_XC_0_2()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var cI=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',5,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,6,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,7,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,8,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(oJ,eN)
if(_oz(z,9,e,s,gg)){eN.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(cI,oJ)
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(fE,cF)
}
else if(_oz(z,11,e,s,gg)){fE.wxVkey=2
}
fE.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx47_XC_0_3()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,3,e,s,gg)){oR.wxVkey=1
}
var fS=_n('view')
_rz(z,fS,'class',4,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',5,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,6,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,7,e,s,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(fS,cW)
var cT=_v()
_(fS,cT)
if(_oz(z,8,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,9,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,10,e,s,gg)){oV.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(xQ,fS)
oR.wxXCkey=1
_(oP,xQ)
}
else if(_oz(z,11,e,s,gg)){oP.wxVkey=2
}
oP.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx47_XC_0_4()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
if(_oz(z,1,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
}
t1.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx47_XC_0_5()
var o4=_n('perinfo-protect-float')
_rz(z,o4,'forceExitMiniapp',0,e,s,gg)
_(r,o4)
var x5=_mz(z,'scroll-view',['bindscrolltolower',1,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollY',4,'style',5],[],e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',7,e,s,gg)
var f7=_mz(z,'guide-info',['guideBasicInfo',8,'guideLoading',1,'guideSuccess',2,'hideCityTop',3,'orderAmount',4,'ubtInfo',5],[],e,s,gg)
_(o6,f7)
var c8=_mz(z,'before-beparture',['beforeDepartureList',14,'beforeDepartureLoading',1,'beforeDepartureSuccess',2,'gs_cid',3,'noGuideInfo',4,'ubtInfo',5,'weatherInfo',6,'weatherLoading',7,'weatherSuccess',8],[],e,s,gg)
_(o6,c8)
var h9=_mz(z,'method',['gs_cid',23,'methodInfo',1,'methodLoading',2,'methodSuccess',3,'ubtInfo',4],[],e,s,gg)
_(o6,h9)
var o0=_mz(z,'ask-list',['askList',28,'askListAppUrl',1,'askListLoading',2,'askListSuccess',3,'ubtInfo',4],[],e,s,gg)
_(o6,o0)
_(x5,o6)
var cAB=_n('view')
_rz(z,cAB,'class',33,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,34,e,s,gg)){oBB.wxVkey=1
}
var aDB=_mz(z,'waterfall',['bindgetref',35,'cStyle',1,'className',2,'extra',3,'globalInfo',4,'id',5,'ignoreLocation',6,'source',7],[],e,s,gg)
_(cAB,aDB)
var lCB=_v()
_(cAB,lCB)
if(_oz(z,43,e,s,gg)){lCB.wxVkey=1
var tEB=_mz(z,'waterfall',['bindgetref',44,'cStyle',1,'className',2,'extra',3,'ignoreLocation',4,'source',5],[],e,s,gg)
_(lCB,tEB)
}
oBB.wxXCkey=1
lCB.wxXCkey=1
lCB.wxXCkey=3
_(x5,cAB)
_(r,x5)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/index/components/askList/askList.wxml'] = [$gwx47_XC_0, './pages/vtm/index/components/askList/askList.wxml'];else __wxAppCode__['pages/vtm/index/components/askList/askList.wxml'] = $gwx47_XC_0( './pages/vtm/index/components/askList/askList.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/index/components/beforeDeparture/beforeDeparture.wxml'] = [$gwx47_XC_0, './pages/vtm/index/components/beforeDeparture/beforeDeparture.wxml'];else __wxAppCode__['pages/vtm/index/components/beforeDeparture/beforeDeparture.wxml'] = $gwx47_XC_0( './pages/vtm/index/components/beforeDeparture/beforeDeparture.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/index/components/guideInfo/guideInfo.wxml'] = [$gwx47_XC_0, './pages/vtm/index/components/guideInfo/guideInfo.wxml'];else __wxAppCode__['pages/vtm/index/components/guideInfo/guideInfo.wxml'] = $gwx47_XC_0( './pages/vtm/index/components/guideInfo/guideInfo.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/index/components/method/method.wxml'] = [$gwx47_XC_0, './pages/vtm/index/components/method/method.wxml'];else __wxAppCode__['pages/vtm/index/components/method/method.wxml'] = $gwx47_XC_0( './pages/vtm/index/components/method/method.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/index/index.wxml'] = [$gwx47_XC_0, './pages/vtm/index/index.wxml'];else __wxAppCode__['pages/vtm/index/index.wxml'] = $gwx47_XC_0( './pages/vtm/index/index.wxml' );
	;__wxRoute = "pages/vtm/index/components/askList/askList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/index/components/askList/askList.js";define("pages/vtm/index/components/askList/askList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../cwx/cwx.js"),a=require("../../../utils/index");Component({properties:{askListSuccess:{type:Boolean},askListLoading:{type:Boolean},askList:{type:Array,value:[],observer:function(e){wx.j("TaH"),t.cwx.sendUbtExpose.refreshObserve(this)}},askListAppUrl:{type:String,value:[]},ubtInfo:{type:Object,observer:function(t){wx.j("Hx5"),this.setData({exposeAsk:e(e({},this.data.exposeAsk),{},{data:t})})}}},lifetimes:{attached:function(){t.cwx.sendUbtExpose.observe(this)}},data:{exposeAsk:{ubtKeyName:"gst_qrcode_cjwd_expo"}},methods:{getExposeData:a.sendExposeData,askJumpAll:function(){wx.j("6c9");var a=this.data.askListAppUrl;t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_acjwd_click",e(e({},this.data.ubtInfo),{},{url:a,isAll:1}));var s={url:encodeURIComponent(a),pageId:"245007",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(s)})},askJump:function(a){wx.j("jXQ");var s=a.currentTarget.dataset.index,c=this.data.askList[s],r=c.DistrictEName,i=c.DistrictId,o=c.AskId,n="https://m.ctrip.com/webapp/you/asks/".concat(r).concat(i,"/").concat(o,".html");t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_acjwd_click",e(e({},this.data.ubtInfo),{},{url:n}));var p={url:encodeURIComponent(n),pageId:"214073",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(p)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/vtm/index/components/askList/askList.js'});require("pages/vtm/index/components/askList/askList.js");;__wxRoute = "pages/vtm/index/components/beforeDeparture/beforeDeparture";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/index/components/beforeDeparture/beforeDeparture.js";define("pages/vtm/index/components/beforeDeparture/beforeDeparture.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../cwx/cwx.js"),a=require("../../../utils/index");Component({properties:{noGuideInfo:{type:Boolean},weatherSuccess:{type:Boolean},weatherLoading:{type:Boolean},beforeDepartureSuccess:{type:Boolean},beforeDepartureLoading:{type:Boolean},weatherInfo:{type:Object,value:{},observer:function(e){wx.j("W0L"),t.cwx.sendUbtExpose.refreshObserve(this)}},beforeDepartureList:{type:Array,value:[],observer:function(e){wx.j("Rr4"),null!=e&&e.length&&t.cwx.sendUbtExpose.refreshObserve(this)}},gs_cid:{type:String,value:""},ubtInfo:{type:Object,observer:function(t){wx.j("wVQ"),this.setData({exposeTravel:e(e({},this.data.exposeTravel),{},{data:t}),exposeWeather:e(e({},this.data.exposeWeather),{},{data:t}),exposeData:{EXCHANGE_BILL:{ubtKeyName:"gst_qrcode_xqhh_expo",data:t},INSURANCE:{ubtKeyName:"gst_qrcode_xqbx_expo",data:t},RENT_CAR:{ubtKeyName:"gst_qrcode_xqzc_expo",data:t},LUGGAGE_STORAGE:{ubtKeyName:"gst_qrcode_xqxlgj_expo",data:t},GLOBAL_SHOPPING:{ubtKeyName:"gst_qrcode_xqcxqd_expo",data:t}}})}}},lifetimes:{attached:function(){t.cwx.sendUbtExpose.observe(this)}},data:{exposeWeather:{ubtKeyName:"gst_qrcode_xqqqg_expo"},exposeTravel:{ubtKeyName:"gst_qrcode_xqcxqd_expo"},exposeData:{EXCHANGE_BILL:{ubtKeyName:"gst_qrcode_xqhh_expo"},INSURANCE:{ubtKeyName:"gst_qrcode_xqbx_expo"},RENT_CAR:{ubtKeyName:"gst_qrcode_xqzc_expo"},LUGGAGE_STORAGE:{ubtKeyName:"gst_qrcode_xqxlgj_expo"},GLOBAL_SHOPPING:{ubtKeyName:"gst_qrcode_xqcxqd_expo"}},ubtclick:{EXCHANGE_BILL:"gst_qrcode_axqhh_click",INSURANCE:"gst_qrcode_axqbx_click",RENT_CAR:"gst_qrcode_axqzc_click",LUGGAGE_STORAGE:"gst_qrcode_axqxlgj_click",GLOBAL_SHOPPING:"gst_qrcode_axqqqg_click"}},methods:{getExposeData:a.sendExposeData,weatherJump:function(){var a;wx.j("t7R");var o=null===(a=this.data)||void 0===a?void 0:a.gs_cid;t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_atianqi_click",e({},this.data.ubtInfo));var r={url:encodeURIComponent("https://m.ctrip.com/webapp/you/gsdestination/weather/d".concat(o,".html?seo=0&hideheader=true")),pageId:"10650017289",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(r)})},toVtmMini:function(){wx.j("o96"),t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_axqcxqd_click",e({},this.data.ubtInfo));var a={url:encodeURIComponent("https://m.ctrip.com/webapp/vacations/vtmportal/triplist?DestCityId=".concat(this.data.ubtInfo.destcityid,"&sourcefrom=vtmMini")),pageId:"10320642318",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(a)})},travelJump:function(a){wx.j("mpw");var o=a.currentTarget.dataset.url,r=a.currentTarget.dataset.code,c=this.data.ubtclick[r];t.cwx.sendUbtByPage.ubtTrace(c,e(e({},this.data.ubtInfo),{},{url:o}));var s=new RegExp(/http(s)?:\/\/([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?/);if(o)if(s.test(o)){var i={url:encodeURIComponent(o),isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(i)})}else t.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_dev_log",{title:"miniprogram_vtm_to_page_no_h5",url:o}),t.cwx.cwx_navigateToMiniProgram({shortLink:o})}}});
},{isPage:false,isComponent:true,currentFile:'pages/vtm/index/components/beforeDeparture/beforeDeparture.js'});require("pages/vtm/index/components/beforeDeparture/beforeDeparture.js");;__wxRoute = "pages/vtm/index/components/guideInfo/guideInfo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/index/components/guideInfo/guideInfo.js";define("pages/vtm/index/components/guideInfo/guideInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../cwx/cwx.js");Component({properties:{guideBasicInfo:{type:Object,value:{}},orderAmount:{type:String,value:""},guideSuccess:{type:Boolean},guideLoading:{type:Boolean},hideCityTop:{type:Boolean},ubtInfo:{type:Object}},data:{},methods:{guideIdJump:function(){var i,t;wx.j("rwk");var o=null===(i=this.data)||void 0===i||null===(t=i.guideBasicInfo)||void 0===t?void 0:t.homeH5Url;if(a.cwx.sendUbtByPage.ubtTrace("gst_qrcode_axiangdaoren_click",e(e({},this.data.ubtInfo),{},{url:o})),o){var n={url:encodeURIComponent("".concat(o,"&allianceid=").concat(this.data.ubtInfo.allianceid)),pageId:"10650038741",isShareWebUrl:!0};a.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(n)})}},cityTopJump:function(){var i,t,o;wx.j("hms");var n=null===(i=this.data)||void 0===i||null===(t=i.guideBasicInfo)||void 0===t||null===(o=t.cityTopInfo)||void 0===o?void 0:o.h5Url;if(a.cwx.sendUbtByPage.ubtTrace("gst_qrcode_akoubei_click",e(e({},this.data.ubtInfo),{},{url:n})),n){var c={url:encodeURIComponent("".concat(n,"&allianceid=").concat(this.data.ubtInfo.allianceid)),pageId:"10650087476",isShareWebUrl:!0};a.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(c)})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/vtm/index/components/guideInfo/guideInfo.js'});require("pages/vtm/index/components/guideInfo/guideInfo.js");;__wxRoute = "pages/vtm/index/components/method/method";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/index/components/method/method.js";define("pages/vtm/index/components/method/method.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../cwx/cwx.js"),a=require("../../../utils/index");Component({properties:{gs_cid:{type:String},methodLoading:{type:Boolean},methodSuccess:{type:Boolean},methodInfo:{type:Object,value:{},observer:function(){wx.j("VG6"),t.cwx.sendUbtExpose.refreshObserve(this)}},ubtInfo:{type:Object,observer:function(t){wx.j("W2q"),this.setData({exposeBook:e(e({},this.data.exposeBook),{},{data:t}),exposeRanking:e(e({},this.data.exposeRanking),{},{data:t})})}}},data:{exposeBook:{ubtKeyName:"gst_qrcode_znzgl_expo"},exposeRanking:{ubtKeyName:"gst_qrcode_glbd_expo"}},lifetimes:{attached:function(){t.cwx.sendUbtExpose.observe(this)}},methods:{getExposeData:a.sendExposeData,bookJump:function(){var a,o,n;wx.j("odt");var i=null==this||null===(a=this.data)||void 0===a||null===(o=a.methodInfo)||void 0===o||null===(n=o.bookInfo)||void 0===n?void 0:n.bookJumpUrl;t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_aznzgl_click",e(e({},this.data.ubtInfo),{},{url:i}));var c={url:encodeURIComponent("".concat(i,"&allianceid=").concat(this.data.ubtInfo.allianceid)),pageId:"10650073218",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(c)})},rankingJump:function(){wx.j("qn2");var a="https://m.ctrip.com/webapp/you/cranking/crankingHome.html?isHideNavBar=YES&ishideheader=true&districtId=".concat(this.data.gs_cid,"&allianceid=").concat(this.data.ubtInfo.allianceid);t.cwx.sendUbtByPage.ubtTrace("gst_qrcode_aglbd_click",e(e({},this.data.ubtInfo),{},{url:a}));var o={url:encodeURIComponent(a),pageId:"10650065488",isShareWebUrl:!0};t.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(o)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/vtm/index/components/method/method.js'});require("pages/vtm/index/components/method/method.js");;__wxRoute = "pages/vtm/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/index/index.js";define("pages/vtm/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../cwx/cwx.js"),s=require("../utils/index");(0,a.CPage)({pageId:"10650096504",autoExpose:!0,data:{ubtInfo:{allianceid:"3832775",destcityid:"",destcityname:"",pageId:"10650096504"},guideLoading:!0,guideSuccess:!1,guideBasicInfo:{},weatherSuccess:!1,weatherLoading:!0,weatherInfo:{},beforeDepartureSuccess:!1,beforeDepartureLoading:!0,beforeDepartureList:[],methodSuccess:!1,methodLoading:!0,methodInfo:{},askListSuccess:!1,askListLoading:!0,askList:[],askListAppUrl:"",activeIndex:0,globalInfo:{},exposeFind1:{ubtKeyName:"gst_qrcode_scgl_expo"},exposeFind2:{ubtKeyName:"gst_qrcode_yhfx_expo"},footerTab:[{index:0,text:"首页",icon:"wechat_vtm_font-tiny-home",color:"#006FF6"},{index:1,text:"出行清单",icon:"wechat_vtm_font-travel-list",color:"#111111"},{index:2,text:"紧急支援",icon:"wechat_vtm_font-emergency-support",color:"#111111"}]},onLoad:function(e){var t=this;a.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_pageinfo",{pageid:"10650096504",title:"ediath_pageview",data:e});var i=e.destSetName,o=e.cid,n=e.cnm,d=e.guideId,r=e.hideCityTop,c=e.destSetId,u=e.uid;this.query={destSetId:c,destSetName:i?decodeURIComponent(i):void 0,districtId:o,districtName:n?decodeURIComponent(n):void 0,euid:e.uid,uid:u,guideId:d,hideCityTop:"1"===r,allianceid:e.allianceid||"3832775"};var l=a.cwx.mkt.getUnion();l.allianceid="3832775",a.cwx.mkt.setUnion(l);var g=a.cwx.user.isLogin(),h=wx.getLaunchOptionsSync().scene;if(g||1154===h){if(1154===h){var f=wx.getSystemInfoSync();this.setData({safeAreaHeight:f.safeArea.height})}this.requestServer(e)}else(0,s.judgeProtect)((function(){wx.j("iOg"),a.cwx.user.login({callback:function(){wx.j("Gws"),t.requestServer(e)}})}),(function(){wx.j("aHP"),t.requestServer(e)}));a.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_dev_log",{title:"miniprogram_zbvtm_islogin",data:{isLogin:g}})},requestServer:function(){wx.j("4Bz");var e=wx.getSystemInfoSync(),t=e.screenHeight-e.safeArea.bottom||21,a=e.screenHeight-t-52,s={kpi:{allianceid:this.query.allianceid,sourceid:"miniguide"}},o={uids:this.query.uid,kpi:{allianceid:this.query.allianceid,sourceid:"guideteam"}},n=JSON.stringify(s),d=JSON.stringify(o),r=i(i({},this.data.ubtInfo),{},{destsegroupid:this.query.destSetId,advisorid:this.query.guideId,allianceid:this.query.allianceid,destcityid:this.query.districtId,destcityname:this.query.districtName});this.setData({ubtInfo:r,exposeFind1:i(i({},this.data.exposeFind1),{},{data:r}),exposeFind2:i(i({},this.data.exposeFind2),{},{data:r}),showTab:this.query.uid,destSetName:this.query.destSetName,hideCityTop:this.query.hideCityTop,scrollHeight:a,bottomSafeArea:t,extraJsonString1:n,extraJsonString2:d,globalInfo:{geoType:"base",id:this.query.districtId,type:3}}),this.init(),this.initTransferCid()},init:function(){var e=this;wx.j("zhR"),a.cwx.request({url:"/restapi/soa2/19684/json/getGuideDetailV2",method:"POST",data:{needOther:!0,guideList:[{guideId:this.query.guideId}],sceneCode:"guide_detail"},success:function(t){var i;wx.j("LwV");var a=null==t||null===(i=t.data.guideDetailList)||void 0===i?void 0:i[0],s=((null==a?void 0:a.guideOtherInfo)||{}).orderAmount;e.setData({orderAmount:s})},fail:function(e){}}),a.cwx.request({url:"/restapi/soa2/13310/json/VtmDestsetGetBeforeDepartureConfig",method:"POST",data:{destSetId:this.query.destSetId},success:function(t){if(wx.j("9tz"),200===t.statusCode){var i,a,s=(null==t||null===(i=t.data)||void 0===i||null===(a=i.data)||void 0===a?void 0:a.beforeDepartureConfig)||[];e.setData({beforeDepartureLoading:!1,beforeDepartureSuccess:s.length>0,beforeDepartureList:s})}else e.setData({beforeDepartureLoading:!1,beforeDepartureSuccess:!1})},fail:function(t){wx.j("VQd"),e.setData({beforeDepartureLoading:!1,beforeDepartureSuccess:!1})}})},transferCid:function(e){return wx.j("1iA"),new Promise((function(t,i){wx.j("32U"),a.cwx.request({url:"/restapi/soa2/13373/json/map",method:"POST",data:{globalid:e,geocategoryid:3,type:"base"},success:function(e){var a;wx.j("iOr");var s=(null==e||null===(a=e.data)||void 0===a?void 0:a.locations)||[],o="";s.forEach((function(e){wx.j("Tqn"),"gs_district"===e.type&&(o=e.globalid)})),o?t({gs_cid:o}):i({gs_cid:o,res:e})},fail:function(t){wx.j("HPL"),i({cityId:e,error:t})}})}))},initTransferCid:function(){var s=this;return t(e().mark((function t(){var o,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("ZJo"),e.prev=1,e.next=4,s.transferCid(s.query.districtId);case 4:o=e.sent,n=o.gs_cid,s.setData({gs_cid:n}),a.cwx.request({url:"/restapi/soa2/19684/json/getGuideDetailV2",method:"POST",data:{coverImageSize:"C_568_320",logoImageSize:"C_300_300",needComment:!0,needCommentTag:!0,needOther:!0,needTag:!0,needRecommendedReason:!0,guideList:[{guideId:s.query.guideId}],sceneCode:"guide_detail",districtId:n},success:function(e){if(wx.j("hHw"),200===e.statusCode){var t,i=null==e||null===(t=e.data.guideDetailList)||void 0===t?void 0:t[0],o=(null==i?void 0:i.guideBasicInfo)||{},n=o.logoImgUrl,d=o.name,r=((null==i?void 0:i.guideOtherInfo)||{}).homeH5Url,c=(null==i?void 0:i.commentInfo)||{},u=c.commentCount,l=c.recommendedReason,g=(null==i?void 0:i.tagList)||[],h="",f=null;g.forEach((function(e){if(wx.j("a4t"),"entrytime"===e.code)h=e.content;else if("city_top"===e.code){var t;f={content:"入选".concat(s.query.destSetName||"","·当地向导口碑榜"),h5Url:null==e||null===(t=e.urls)||void 0===t?void 0:t.h5Url}}})),s.setData({guideBasicInfo:{logoImgUrl:n,homeH5Url:r,name:d,entrytime:h,commentCount:u,recommendedReason:l,cityTopInfo:f},guideSuccess:!!i,guideLoading:!1}),i||a.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_dev_log",{title:"miniprogram_zbvtm_guide_".concat(s.query.guideId)})}else s.setData({guideSuccess:!1,guideLoading:!1})},fail:function(){wx.j("mV2"),s.setData({guideSuccess:!1,guideLoading:!1})}}),a.cwx.request({url:"/restapi/soa2/13792/json/searchAskForH5",method:"POST",data:{TagIdList:[0],DistrictId:n,PageSize:3,PageNum:0,SearchType:1,RelationType:6},success:function(e){if(wx.j("7kG"),200===e.statusCode){var t,i,a=(null==e||null===(t=e.data)||void 0===t?void 0:t.AskList)||[],o=null==e||null===(i=e.data)||void 0===i?void 0:i.AskListAppUrl;s.setData({askListSuccess:a.length>0,askListLoading:!1,askList:a,askListAppUrl:o})}else s.setData({askListSuccess:!1,askListLoading:!1})},fail:function(){wx.j("Tes"),s.setData({askListSuccess:!1,askListLoading:!1})}}),a.cwx.request({url:"/restapi/soa2/13310/json/VtmGetDestAggregateContent",method:"POST",data:{strategyDistrictId:n,districtId:n},success:function(e){if(wx.j("fiD"),200===e.statusCode){var t,a,o,n=null==e||null===(t=e.data)||void 0===t||null===(a=t.data)||void 0===a||null===(o=a.searchBook)||void 0===o?void 0:o.bookInfo;s.setData({methodLoading:!1,methodSuccess:!0,methodInfo:{bookInfo:n?i(i({},n),{},{coverImage:n.coverImage?"".concat(n.coverImage,"?proc=resize/m_c,w_360,h_210,B8E0"):""}):null}})}else s.setData({methodLoading:!1,methodSuccess:!0})},fail:function(e){wx.j("gVc"),s.setData({methodLoading:!1,methodSuccess:!1})}}),a.cwx.request({url:"/restapi/soa2/13310/json/VtmGetLiveWeather",method:"POST",data:{districtId:n},success:function(e){if(wx.j("4ad"),200===e.statusCode){var t,i,o=null==e||null===(t=e.data)||void 0===t||null===(i=t.data)||void 0===i?void 0:i.weather;s.setData({weatherSuccess:!!o,weatherLoading:!1,weatherInfo:o}),(null==o?void 0:o.wNo)>34&&a.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_dev_log",{title:"miniprogram_zbvtm_wNo_".concat(null==o?void 0:o.wNo)})}else s.setData({weatherLoading:!1,weatherSuccess:!1})},fail:function(e){wx.j("lBG"),s.setData({weatherLoading:!1,weatherSuccess:!1})}}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(1),a.cwx.sendUbtByPage.ubtDevTrace("dcs_ediath_dev_log",{title:"miniprogram_zbvtm_init_error",error:e.t0});case 16:case"end":return e.stop()}}),t,null,[[1,13]])})))()},getExposeData:s.sendExposeData,getTitle:function(){return wx.j("STQ"),"Hi，我是你的".concat(this.data.destSetName||"","站领队，点击查看私藏攻略")},getQuery:function(){wx.j("S4U");var e=this.query,t=e.destSetId,i=e.destSetName,a=e.hideCityTop,s=e.guideId,o=e.districtId,n=e.districtName,d=e.euid,r=e.allianceid;return"destSetId=".concat(t,"&destSetName=").concat(i,"&hideCityTop=").concat(a?"1":"","&guideId=").concat(s,"&cid=").concat(o,"&cnm=").concat(n,"&uid=").concat(d,"&allianceid=").concat(r)},onShareAppMessage:function(){return{title:this.getTitle(),path:"/pages/vtm/index/index?".concat(this.getQuery())}},onShareTimeline:function(){return{title:this.getTitle(),query:"".concat(this.getQuery())}},onAddToFavorites:function(){return{title:this.getTitle(),query:this.getQuery()}},handleBtnClick:function(e){wx.j("ElL");var t=e.currentTarget.dataset.index;a.cwx.sendUbtByPage.ubtTrace("0"===t?"gst_qrcode_ayhfx_click":"gst_qrcode_ascgl_click",i({},this.data.ubtInfo)),this.setData({activeIndex:+t})},getWaterfallRef0:function(e){wx.j("tF8"),this.waterfallRef0=e.detail},getWaterfallRef1:function(e){wx.j("cm5"),this.waterfallRef1=e.detail},getWaterfallListMore:function(){wx.j("2Ex"),0===this.data.activeIndex?this.waterfallRef0&&this.waterfallRef0.getListMore():this.waterfallRef1&&this.waterfallRef1.getListMore()},footerJump:function(e){switch(wx.j("Dje"),e.currentTarget.dataset.index){case 1:a.cwx.sendUbtByPage.ubtTrace("gst_qrcode_adbcxqd_click",i({},this.data.ubtInfo));var t={url:encodeURIComponent("https://m.ctrip.com/webapp/vacations/vtmportal/triplist?DestCityId=".concat(this.query.districtId,"&sourcefrom=vtmMini")),pageId:"10320642318",isShareWebUrl:!0};a.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(t)});break;case 2:a.cwx.sendUbtByPage.ubtTrace("gst_qrcode_asos_click",i({},this.data.ubtInfo));var s={url:encodeURIComponent("https://m.ctrip.com/webapp/vacations/vtmportal/sos?navBarStyle=white&isHideNavBar=YES&from_native_page=1"),pageId:"10320654818",isShareWebUrl:!0};a.cwx.navigateTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(s)})}}});
},{isPage:true,isComponent:true,currentFile:'pages/vtm/index/index.js'});require("pages/vtm/index/index.js");$gwx47_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_1 || [];
function gz$gwx47_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_1=true;
var x=['./pages/vtm/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vtm/webview/webview.wxml'] = [$gwx47_XC_1, './pages/vtm/webview/webview.wxml'];else __wxAppCode__['pages/vtm/webview/webview.wxml'] = $gwx47_XC_1( './pages/vtm/webview/webview.wxml' );
	;__wxRoute = "pages/vtm/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vtm/webview/webview.js";define("pages/vtm/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({onLoad:function(r){var a={url:JSON.parse(r.data).url,isShareWebUrl:!0};e.cwx.redirectTo({url:"/cwx/component/cwebview/cwebview?data="+JSON.stringify(a)})}});
},{isPage:true,isComponent:true,currentFile:'pages/vtm/webview/webview.js'});require("pages/vtm/webview/webview.js");