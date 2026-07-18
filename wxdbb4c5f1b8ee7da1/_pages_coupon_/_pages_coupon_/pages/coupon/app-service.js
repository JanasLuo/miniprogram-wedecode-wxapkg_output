var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/coupon/cloud-get-coupon.json'] = {"navigationBarTitleText":"猫眼优惠券","usingComponents":{}};
		__wxAppCode__['pages/coupon/coupon-detail.json'] = {"navigationBarTitleText":"领券中心","usingComponents":{}};
		__wxAppCode__['pages/coupon/coupon-result.json'] = {"navigationBarTitleText":"猫眼优惠券","usingComponents":{"loading":"../../components/loading/index","exception":"../../components/exception/index"}};
		__wxAppCode__['pages/coupon/draw-coupon.json'] = {"usingComponents":{}};
		__wxAppCode__['pages/coupon/get-coupon.json'] = {"navigationBarTitleText":"领券中心","usingComponents":{}};
		__wxAppCode__['pages/coupon/show-coupon.json'] = {"navigationBarTitleText":"猫眼优惠券","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/coupon/cloud-get-coupon.wxml"]=["./footer.wxml","./pages/coupon/template/_movie-card.wxml","./pages/coupon/template/_pop_want-see.wxml",];__WXML_DEP__["./pages/coupon/coupon-detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/coupon/coupon-result.wxml"]=["./footer.wxml","./pages/coupon/template/_movie-card.wxml","./pages/coupon/template/_pop_want-see.wxml",];__WXML_DEP__["./pages/coupon/draw-coupon.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/coupon/get-coupon.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/coupon/show-coupon.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/coupon/template/_movie-card.wxml"]=["./tpl/movie-tag.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-content'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([3,'b_movie_ol4z99us_mc'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([a,[3,'movie-info '],[[2,'?:'],[[7],[3,'isTips']],[1,'tips-black'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]])
Z([[7],[3,'isCardBuy']])
Z([[2,'?:'],[[7],[3,'isUnWish']],[[7],[3,'wishTap']],[1,'cancelToast']])
Z([[2,'?:'],[[7],[3,'isUnWish']],[1,'btn-wish'],[1,'btn-wished']])
Z([[7],[3,'isUnWish']])
Z([3,'movieCard'])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isCardBuy',[[7],[3,'isCardBuy']]]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'cardWish']]])
Z(z[0])
Z([3,'movieTipsCard'])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'wishTap',[1,'wishAndSubscribe']]],[[8],'isTips',[1,true]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tips-want-see'])
Z([[7],[3,'isGuideA']])
Z(z[0])
Z([a,[3,'position: '],[[2,'||'],[[7],[3,'positionValue']],[1,'absolute']]])
Z(z[1])
Z(z[1])
Z([3,'guideA'])
Z([[7],[3,'show']])
Z([3,'guideB'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/coupon/template/_movie-card.wxml','../../../tpl/movie-tag.wxml','./pages/coupon/template/_pop_want-see.wxml'];d_[x[0]]={}
d_[x[0]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2,'data-val_bid',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',7,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
else{hG.wxVkey=2
var cI=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,16,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],1,1802)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["movieTipsCard"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':movieTipsCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,18,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,20,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],1,2340)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
d_[x[2]]["tips-want-see"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':tips-want-see'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["guideA"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':guideA'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["guideB"]=function(e,s,r,gg){
var z=gz$gwx12_2()
var b=x[2]+':guideB'
r.wxVkey=b
gg.f=$gdc(f_["./pages/coupon/template/_pop_want-see.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx12_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/template/_movie-card.wxml'] = [$gwx12, './pages/coupon/template/_movie-card.wxml'];else __wxAppCode__['pages/coupon/template/_movie-card.wxml'] = $gwx12( './pages/coupon/template/_movie-card.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/template/_pop_want-see.wxml'] = [$gwx12, './pages/coupon/template/_pop_want-see.wxml'];else __wxAppCode__['pages/coupon/template/_pop_want-see.wxml'] = $gwx12( './pages/coupon/template/_pop_want-see.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/coupon/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={TPLS:["yjHCfwmqC-RFHylS8yoLVk--mrKmA-ze02bHQOQD1F8","8B33u4mj899u7Sqwnc5ovuRybsqwU7J7dI69OjpOr5g","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],SUB_ICON:[{icon:"//obj.pipi.cn/festatic/common/image/f3c5b54ad4ad1435184aebd1481399f0.png",txt:"券到账提醒"},{icon:"//obj.pipi.cn/festatic/common/image/debab809c036ad46dcc626b8fef30055.png",txt:"影片上映提醒"},{icon:"//obj.pipi.cn/festatic/common/image/9f12f4a8b1b6062c31ca9bfc6e315b67.png",txt:"券过期提醒"}],MODAL_TIPS:[{icon:"//obj.pipi.cn/festatic/common/image/335311c2f739b63296907b4d0fd7bec4.png",txt:"电影开售第一时间通知你哦 ~ "},{icon:"//obj.pipi.cn/festatic/common/image/b2cc0c85e43041d0caa074096daff33d.png",txt:"还有优惠券到期提醒呢 ~"}],MESSAGE_MAP:{0:["//obj.pipi.cn/festatic/common/image/8858a54a07e3284bcf5fe0d59241c74a.png","领取成功！"],2:["//obj.pipi.cn/festatic/common/image/96012804a6e4aab29a155e136c2e0a95.png","已超量"],3:["//obj.pipi.cn/festatic/common/image/50f39faba4208cbb42e25bd52267d9f4.png","已领取"],6:["//obj.pipi.cn/festatic/common/image/96012804a6e4aab29a155e136c2e0a95.png","命中的领券方案中所配置的券已无余量"],9:["//obj.pipi.cn/festatic/common/image/a7e3412cbb2de44f1b7e014258e611ea.png","活动已结束，下次赶早哦"],10:["//obj.pipi.cn/festatic/common/image/32c1011c1d8ace60809527409ff3c441.png","活动还未开始"],16:["//obj.pipi.cn/festatic/common/image/f318ad652d1376cb796632e5c42fe790.png","今天活动已经结束啦，明天早点来哦～"],99:["//obj.pipi.cn/festatic/common/image/a73f593341e08e7830731f2401fde235.png","网络开小差了，请稍后重试"]},GUIDE_TYPE:{NUll:0,MOVIECARD:1,POP:2,RADICAL:3},BTN_TYPES:{HOTLIST:{status:0,text:"了解电影详情",bid:"b_movie_md9gxvp0_mc",url:"/pages/cinema/index?movieId=${id}"},BUY:{status:1,text:"去购票",bid:"b_movie_buyticketbutton_mc",url:"/pages/cinemasub/movie?movieId=${id}"},DETAIL:{status:2,text:"了解电影详情",bid:"b_movie_md9gxvp0_mc",url:"/pages/movie/movie?movieId=${id}"},CUSTOM:{status:3,text:"去购票",bid:"b_movie_buyticketbutton_mc",url:""}},MOVIE_CARD_BUY:{NO:!1,YES:!0}}}();
},{isPage:false,isComponent:false,currentFile:'pages/coupon/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/coupon/_coupon-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loadActivity=function(t){return n.default.db.collection("activity-data").doc(t).get().then((function(t){return t.data.data}))},exports.loadUserGroup=function(t){return o.request().post("/activity/api/user/getGroupIds").query({channelId:o.channelId,activityId:t||""}).header({token:(o.$user||{}).token,"content-type":"application/json"}).host("userrelation").end().then((function(t){var e=t.body.data;return(void 0===e?[]:e)||[]}))};var t,e=require("../../scripts/cloud"),n=(t=e)&&t.__esModule?t:{default:t},o=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/coupon/_coupon-api.js'});$gwx12_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_0 || [];
function gz$gwx12_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataready']])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapLogin'],[1,'goToLogin']])
Z([3,'coupon-content'])
Z([a,[3,'background-image: url('],[[7],[3,'activityBgImage']],[3,')']])
Z([[7],[3,'redPacketBtnImage']])
Z([[7],[3,'buttonImage']])
Z([[2,'&&'],[[7],[3,'isUnWish']],[[7],[3,'isGuideA']]])
Z([[9],[[9],[[9],[[8],'isAutoWish',[[7],[3,'isAutoWish']]],[[8],'isGuideA',[[7],[3,'isGuideA']]]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'positionValue',[1,'static']]])
Z([3,'tips-want-see'])
Z([[7],[3,'isGuideC']])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isCardBuy',[[7],[3,'isCardBuy']]]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'positionValue',[1,'static']]])
Z([3,'movieCard'])
Z([[7],[3,'isUnWish']])
Z([[8],'show',[[7],[3,'isPopWish']]])
Z([3,'guideA'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_0=true;
var x=['./pages/coupon/cloud-get-coupon.wxml','template/_movie-card.wxml','template/_pop_want-see.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_0_1()
var fE=e_[x[0]].i
var cF=e_[x[0]].j
_ai(fE,x[1],e_,x[0],1,1)
_ai(fE,x[2],e_,x[0],1,42)
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var cI=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,6,e,s,gg)){aL.wxVkey=1
var eN=_v()
_(aL,eN)
var bO=_oz(z,8,e,s,gg)
var oP=_gd(x[0],bO,e_,d_)
if(oP){
var xQ=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[0],1,629)
}
var tM=_v()
_(cI,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
var oR=_v()
_(tM,oR)
var fS=_oz(z,11,e,s,gg)
var cT=_gd(x[0],fS,e_,d_)
if(cT){
var hU=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[0],1,798)
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(hG,cI)
}
var oH=_v()
_(r,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
var oV=_v()
_(oH,oV)
var cW=_oz(z,14,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],1,1027)
}
_ic(x[3],e_,x[0],e,s,r,gg);
hG.wxXCkey=1
oH.wxXCkey=1
fE.pop()
fE.pop()
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/cloud-get-coupon.wxml'] = [$gwx12_XC_0, './pages/coupon/cloud-get-coupon.wxml'];else __wxAppCode__['pages/coupon/cloud-get-coupon.wxml'] = $gwx12_XC_0( './pages/coupon/cloud-get-coupon.wxml' );
	;__wxRoute = "pages/coupon/cloud-get-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/cloud-get-coupon.js";define("pages/coupon/cloud-get-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function i(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function o(a,n){try{var r=i[a](n),s=r.value}catch(t){return void e(t)}if(!r.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}var e=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var e=[],o=!0,a=!1,n=void 0;try{for(var r,s=t[Symbol.iterator]();!(o=(r=s.next()).done)&&(e.push(r.value),!i||e.length!==i);o=!0);}catch(t){a=!0,n=t}finally{try{!o&&s.return&&s.return()}finally{if(a)throw n}}return e}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("./_coupon-api"),n=require("./_constant"),r=require("../../scripts/movie"),s=t(require("../../tpl/search/_search-bar")),u=require("../../scripts/utils"),c=t(require("../../models/url")),d={movie_id:""},h=require("../../scripts/utils").getTodayLastSecond,v=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return t.filter((function(t){var e="number"==typeof t?{groupId:t}:t;return i.find((function(t){return t.groupId==e.groupId}))})).length>0},m=getApp();m.MoviePage(o({val_cid:"c_movie_wxsearch",val_val:d},s.default,{data:o({},s.default.data,{dataready:!1,activityBgImage:"",activityDeclareImage:"",activityHeadImage:"",redPacketBtnImage:"",buttonImage:"",isPopWish:!1,isAutoWish:!1,isUnWish:!1,isGuideA:!1,isGuideB:!1,isGuideC:!1,guideType:n.GUIDE_TYPE.NUll,GUIDE_TYPE:n.GUIDE_TYPE,isCardBuy:n.MOVIE_CARD_BUY.NO}),onLoad:function(t){this.initCity(o({},t,{from:"homepage"})),wx.showLoading({title:"加载中"}),this.options=t;var i=t.tang_id,e=t.type,a=void 0===e?0:e,n=t.movieId;this.type=parseInt(a,10),this.loadData(i),d.movie_id=n},loadData:function(t){var o=this;return i(regeneratorRuntime.mark((function i(){var r,s,u,c,h,m,p,f,g,l,I,y,_,b,w,T,P,D,E;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,Promise.all([(0,a.loadActivity)(t).catch((function(t){return o.reportError(t)})),(0,a.loadUserGroup)(t).catch((function(t){return o.reportError(t)}))]);case 2:r=i.sent,s=e(r,2),u=s[0],c=s[1],wx.hideLoading(),u&&u.custom&&u.custom.before&&(h=u.custom.before,m=n.GUIDE_TYPE.NUll,p="",f="",g="",l="",I="",h.isGuideWish?(y=function(t,i){return t.find((function(t){return t.type===i}))},_=h.whiteGroupIds,b=void 0===_?[]:_,w=h.defaultGuide,T=h.guideList,P=void 0===T?[]:T,v(c,b)?(D=y(P,n.GUIDE_TYPE.MOVIECARD))&&(m=D.type,o.isBuy=D.isBuy,p=D.activityBgImage||"",f=D.activityDeclareImage||"",g=D.activityHeadImage||"",l=D.redPacketBtnImage||"",I=D.buttonImage||""):((E=P.find((function(t){return v(c,t.groupIds)})))||(E=y(P,w)),E&&(m=E.type,o.isBuy=E.isBuy||!1,p=E.activityBgImage||"",f=E.activityDeclareImage||"",g=E.activityHeadImage||"",l=E.redPacketBtnImage||"",I=E.buttonImage||""))):(p=h.activityBgImage,f=h.activityDeclareImage,g=h.activityHeadImage,l=h.redPacketBtnImage,I=h.buttonImage),h.isShowShare||wx.hideShareMenu(),o.activityId=h.activity_id||"",o.activityCode=h.activity_code||"",d.movie_id=h.movieId,o.movieId=h.movieId||"",o.val_lab={movie_id:o.movieId},o.jumpUrl=h.jumpUrl||"",o.btnText=h.btnText||"",o.shareInfoList=h.shareInfoList||[],o.setData({dataready:!0,activityBgImage:p,activityDeclareImage:f,activityHeadImage:g,redPacketBtnImage:l,buttonImage:I,guideType:m,movieId:o.movieId},(function(){o.loadMovie()})));case 8:case"end":return i.stop()}}),i,o)})))()},onTapLogin:function(){this.stats("b_movie_getcouponbutton_mc",{type:this.type,movie_id:this.movieId});var t=this.data,i=t.guideType,e=t.isUnWish,o=t.isAutoWish,a=void 0;if(2!==this.type?a="/pages/coupon/show-coupon?activityCode="+this.activityCode+"&activityId="+this.activityId:(a="/pages/coupon/coupon-result?activityCode="+this.activityCode+"&activityId="+this.activityId+"&movieId="+this.movieId,e&&(a=a+"&guideType="+i),this.jumpUrl&&(a=a+"&jumpUrl= "+encodeURIComponent(this.jumpUrl)+"&btnText="+this.btnText),o&&this.wish()),this.options.authorization){var r=this.options,s=r.randKey,c=r.bizSource,d=r.date,h=r.uniqueNo,v=r.authorization;a=a+(a.includes("?")?"&":"?")+(0,u.obj2qs)({randKey:s,bizSource:c,date:d,uniqueNo:h,authorization:v})}i!==n.GUIDE_TYPE.POP?this.subscribeMessage((function(){m.goto(a)})):m.goto(a)},wish:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"b_movie_couponwant_mc";this.movieId&&(this.stats(i,{movie_id:this.movieId}),m.checkLogin({success:function(){(0,r.movieWish)({method:"post",movieId:t.movieId,bid:i,pageCid:"c_movie_wxsearch"}).then((function(i){i.data.id>0&&t.setData({isUnWish:!1})})).catch((function(i){return t.reportError(i)}))}}))},cardWish:function(){this.wish("b_movie_activitycardwant_mc")},loadMovie:function(){var t=this;if(this.movieId){var i=this.data.guideType,e=this.data,o=e.isGuideA,a=e.isGuideB,s=e.isGuideC;(0,r.movie)(this.movieId).then((function(e){var r=e.wishst,u=e.onSale,c=!r,d=!!t.isBuy&&u;i===n.GUIDE_TYPE.MOVIECARD?s=!0:c&&(i===n.GUIDE_TYPE.RADICAL?o=!0:i===n.GUIDE_TYPE.POP&&(a=!0)),t.setData({movie:e,isUnWish:c,isGuideA:o,isGuideB:a,isGuideC:s,isAutoWish:o,wishst:r,isCardBuy:d})}))}},showWishTap:function(){this.stats("view","b_movie_qmu7h51n_mv"),this.setData({isPopWish:!0})},toBuyTap:function(){this.movieId&&(this.stats("b_movie_a67p9ufy_mc",{movieId:this.movieId}),m.goto("/pages/cinemasub/movie?movieId="+this.movieId))},cancelWishTap:function(){this.setData({isPopWish:!1,isAutoWish:!1})},wishTap:function(){this.setData({isPopWish:!1,isAutoWish:!0})},cancelToast:function(){wx.hideToast(),wx.showToast({title:"已想看，不能再点啦～",icon:"none",duration:1e3})},onShow:function(){this.loadMovie()},onShareAppMessage:function(t){var i=c.default.getCurrentPageUrlWithArgs(),e="快来领券啦",o="";if(this.shareInfoList&&this.shareInfoList.length>0){var a=this.shareInfoList[Math.floor(Math.random()*this.shareInfoList.length)];a&&(a.title&&(e=a.title),a.icon&&(o=a.icon))}return{path:i,imageUrl:o,title:e}},subscribeMessage:function(t){var e=this;return i(regeneratorRuntime.mark((function i(){var o;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,e.requestSubscribeMessage({tplKey:"search_coupon",biz:"other",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(t){return t}));case 2:(o=i.sent).success?e.getAlwaysSubscribe("module").then((function(i){if(i&&i.mainSwitch){var a=[],r=[],s=!1;if(n.TPLS.forEach((function(t){i[t]&&(1===i[t]?a.push(t):2===i[t]&&r.push(t),s=!0)})),!s&&o.oneMoreAccept||s&&a.length>0){e.toast("订阅成功");var u=h();m.store.set("coupon-subscribe-success-"+e.movieId,!0,{expires:u})}else s||o.oneMoreAccept?r.length&&e.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1):e.toast("订阅失败");t&&t()}})).catch((function(i){e.toast("订阅失败"),t&&t()})):o.errCode&&20004===o.errCode&&(e.toast("订阅失败"),t&&t());case 4:case"end":return i.stop()}}),i,e)})))()}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/cloud-get-coupon.js'});require("pages/coupon/cloud-get-coupon.js");$gwx12_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_1 || [];
function gz$gwx12_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showNullPage']]])
Z([[7],[3,'couponList']])
Z([3,'left-info'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'valueLimitDesc']])
Z([[7],[3,'showNullPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_1=true;
var x=['./pages/coupon/coupon-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_1_1()
var t1=e_[x[0]].j
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('view')
_rz(z,o0,'class',2,f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,3,f7,o6,gg)){cAB.wxVkey=1
var oBB=_v()
_(cAB,oBB)
if(_oz(z,4,f7,o6,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
}
else{cAB.wxVkey=2
}
cAB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,1,x5,e,s,gg,o4,'item','index','')
}
var b3=_v()
_(r,b3)
if(_oz(z,5,e,s,gg)){b3.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
e2.wxXCkey=1
b3.wxXCkey=1
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/coupon-detail.wxml'] = [$gwx12_XC_1, './pages/coupon/coupon-detail.wxml'];else __wxAppCode__['pages/coupon/coupon-detail.wxml'] = $gwx12_XC_1( './pages/coupon/coupon-detail.wxml' );
	;__wxRoute = "pages/coupon/coupon-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/coupon-detail.js";define("pages/coupon/coupon-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e={"去兑换":0,"补货中":1,"今日已领完":2,"已达领取上限":3,"积分不足":4,"未开始兑换":5,"已结束兑换":6,"其他":7};t.MoviePage({val_cid:"c_movie_d7khgde6",onLoad:function(n){this.opts=n,wx.hideShareMenu(),t.$user&&t.$user.token?this.initData():t.silentLogin();var o="exchange"!==this.opts.qrjumpscene;this.setData({gift_consume_scores:this.opts.gift_consume_scores,showDisabled:o,disableText:this.opts.detail,buttonState:o?e[this.opts.detail]||7:0})},loginRefresh:function(){this.initData()},silentLoginFail:function(){var e=this;t.checkLogin((function(){e.initData()}))},getCouponRequest:function(){var e=this,n=Object.keys(this.opts||{}).filter((function(t){return"detail"!==t})).map((function(t){return t+"="+encodeURIComponent(e.opts[t])}));return t.request().get("/partner/getCouponDetails.json?"+n.join("&")).header("token",t.$user.token).host("coupon").end().then((function(t){return t.body}))},initData:function(){var t=this;this.loading(!0),this.getCouponRequest().then((function(e){t.loading(!1),e.success?(e.data&&e.data.forEach((function(t){t.value&&(t.smallMoneyFont=String(t.moneyStr).length>=3)})),t.setData({couponList:e.data,showNullPage:!1})):(t.toast(e.errMsg&&e.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"请求失败，请稍后重试"),t.setData({showNullPage:!1}))})).catch((function(e){t.loading(!1),t.reportError(e),e.message&&(e.message.indexOf("timeout")>=0||e.message.indexOf("超时")>=0)?t.setData({showNullPage:!0}):(t.toast("请求失败，请稍后重试"),t.setData({showNullPage:!1}))}))},jumpToGet:function(){var e=this;if(this.data.showDisabled)this.toast(this.data.disableText||"暂时不可领取");else{var n=Object.keys(this.opts||{}).filter((function(t){return"detail"!==t})).map((function(t){return t+"="+encodeURIComponent(e.opts[t])}));t.goto("/pages/coupon/get-coupon?"+n.join("&"))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/coupon-detail.js'});require("pages/coupon/coupon-detail.js");$gwx12_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_2 || [];
function gz$gwx12_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'status']],[1,'00']])
Z([3,'coupon-result'])
Z([[2,'==='],[[7],[3,'guideType']],[[6],[[7],[3,'GUIDE_TYPE']],[3,'MOVIECARD']]])
Z([[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]])
Z([3,'movieTipsCard'])
Z([[2,'!=='],[[7],[3,'guideType']],[[6],[[7],[3,'GUIDE_TYPE']],[3,'MOVIECARD']]])
Z([[8],'show',[[7],[3,'isPopWish']]])
Z([3,'guideB'])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_2=true;
var x=['./pages/coupon/coupon-result.wxml','template/_pop_want-see.wxml','template/_movie-card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_2_1()
var aDB=e_[x[0]].i
var tEB=e_[x[0]].j
_ai(aDB,x[1],e_,x[0],1,1)
_ai(aDB,x[2],e_,x[0],1,44)
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',1,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
var oJB=_v()
_(oHB,oJB)
var fKB=_oz(z,4,e,s,gg)
var cLB=_gd(x[0],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[0],1,1764)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,5,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(eFB,bGB)
}
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,7,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],1,2679)
var aRB=_mz(z,'exception',['bindrefresh',8,'type',1,'visible',2],[],e,s,gg)
_(r,aRB)
var tSB=_n('loading')
_rz(z,tSB,'visible',11,e,s,gg)
_(r,tSB)
_ic(x[3],e_,x[0],e,s,r,gg);
eFB.wxXCkey=1
aDB.pop()
aDB.pop()
tEB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/coupon-result.wxml'] = [$gwx12_XC_2, './pages/coupon/coupon-result.wxml'];else __wxAppCode__['pages/coupon/coupon-result.wxml'] = $gwx12_XC_2( './pages/coupon/coupon-result.wxml' );
	;__wxRoute = "pages/coupon/coupon-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/coupon-result.js";define("pages/coupon/coupon-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=require("./_constant"),i=require("../../scripts/movie"),o=getApp(),s=require("../../scripts/utils"),n=s.getTodayLastSecond,a=s.formatDate;o.MoviePage({val_cid:"c_movie_wxsearchtanchuang",data:{SUB_ICON:e.SUB_ICON,MODAL_TIPS:e.MODAL_TIPS,status:"03",isPopWish:!1,GUIDE_TYPE:e.GUIDE_TYPE},onLoad:function(t){this.options=t,this.initData()},initData:function(){var t=this.options,i=t.movieId,s=void 0===i?"":i,n=t.guideType,a=void 0===n?e.GUIDE_TYPE.NUll:n,r=(a=parseInt(a))===e.GUIDE_TYPE.POP,c=o.store.get("coupon-subscribe-success-"+s);this.setData({subSuccess:c,isPopWish:r,guideType:a,movieId:s}),this.loadMovie(),this.drawCoupon()},drawCoupon:function(){var i=this,s=this.options,n=s.activityId,r=s.activityCode;n||r?o.checkLogin({success:function(){var s={channel_id:o.channelId,token:o.$user.token,uuid:o.$uuid,ci:o.getPropSafely("$location.city",o,1),cityId:o.getPropSafely("$location.city",o,1)};if(n&&(s.activityId=n),r&&(s.activityCode=r),i.options.authorization){var c=i.options;s=t({},s,{randKey:c.randKey,bizSource:c.bizSource,date:c.date,uniqueNo:c.uniqueNo,authorization:c.authorization})}o.request().post("/market/user/center/draw.json").header({uuid:o.$uuid}).send(s).host("api").end().then((function(t){return t.body})).then((function(t){var o=t.success,s=t.code,n=t.data,r=void 0===n?{}:n,c=[];if(o&&r.couponList){var u=!0,h=!1,d=void 0;try{for(var v,p=r.couponList[Symbol.iterator]();!(u=(v=p.next()).done);u=!0){var f=v.value;if(0===f.soldStatus){var l=a(new Date(f.beginTime),"yyyy.MM.dd"),m=a(new Date(f.endTime),"yyyy.MM.dd"),_=+new Date;l.slice(0,4)===m.slice(0,4)&&(m=m.slice(5)),f.expireTime="有效期"+l+"-"+m,_<f.beginTime?(f.status=0,f.buttonUrl=f.toCheckUrl):_>=f.beginTime&&_<f.endTime?(f.status=1,f.buttonUrl=f.toUseUrl):f.status=2,f.value=f.value/(4===f.type?1e3:100),f.priceLimit=f.priceLimit?"满"+f.priceLimit/100+"元可用":"无门槛",c.push(f)}}}catch(t){h=!0,d=t}finally{try{!u&&p.return&&p.return()}finally{if(h)throw d}}}0!==s||o||(s=99),i.setData({status:"00",couponList:c,message:e.MESSAGE_MAP[s]||e.MESSAGE_MAP[99]})})).catch((function(t){i.setData({status:"00",message_icon:e.MESSAGE_MAP[99]})}))}}):this.setData({status:"01"})},loadMovie:function(){var o=this,s=this.options,n=s.movieId,a=s.jumpUrl,r=s.btnText;n?(0,i.movie)(n).then((function(i){var s=i.wishst,c=i.onSale,u=!s,h=e.BTN_TYPES.DETAIL;a?h=t({},e.BTN_TYPES.CUSTOM,{url:decodeURIComponent(a)}):c&&(h=e.BTN_TYPES.BUY),r&&(h=t({},h,{text:r})),o.setData({movieId:n,movie:i,isUnWish:u,btn_info:h})})):this.setData({btn_info:e.BTN_TYPES.HOTLIST})},toBuy:function(){var t=this.options.movieId,i=this.data.btn_info,s=i.url,n=(void 0===s?"":s).replace("${id}",t);o.goto(n),i.status===e.BTN_TYPES.HOTLIST.status&&(o.$cinema_activeTab=1)},subscribeMessage:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function o(s,n){try{var a=e[s](n),r=a.value}catch(t){return void i(t)}if(!a.done)return Promise.resolve(r).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(r)}("next")}))}}(regeneratorRuntime.mark((function i(){var s;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,t.requestSubscribeMessage({tplKey:"search_coupon",biz:"other",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(t){return t}));case 2:(s=i.sent).success?t.getAlwaysSubscribe("module").then((function(i){if(i&&i.mainSwitch){var a=[],r=[],c=!1;if(e.TPLS.forEach((function(t){i[t]&&(1===i[t]?a.push(t):2===i[t]&&r.push(t),c=!0)})),!c&&s.oneMoreAccept||c&&a.length>0){t.toast("订阅成功"),t.setData({subSuccess:!0});var u=t.options.movieId,h=void 0===u?"":u,d=n();o.store.set("coupon-subscribe-success-"+h,!0,{expires:d})}else c||s.oneMoreAccept?r.length&&t.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1):t.toast("订阅失败")}})).catch((function(e){return t.toast("订阅失败")})):s.errCode&&20004===s.errCode&&t.toast("订阅失败");case 4:case"end":return i.stop()}}),i,t)})))()},cancelWishTap:function(){this.setData({isPopWish:!1,isAutoWish:!1})},wishTap:function(){this.wish("b_movie_popupwant_mc"),this.setData({isPopWish:!1})},wish:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"b_movie_couponwant_mc",s=this.options.movieId,n=void 0===s?"":s;n&&(this.stats(e,{movie_id:n},"c_movie_wxsearchtanchuang"),o.checkLogin({success:function(){(0,i.movieWish)({method:"post",movieId:n,bid:e,pageCid:"c_movie_wxsearchtanchuang"}).then((function(e){e.data.id>0&&t.setData({isUnWish:!1})})).catch((function(e){return t.reportError(e)}))}}))},wishAndSubscribe:function(){this.wish("b_movie_activitycardwant_mc"),this.subscribeMessage()},cancelToast:function(){wx.hideToast(),wx.showToast({title:"已经标记想看啦，不能再点啦",icon:"success",duration:1e3})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/coupon-result.js'});require("pages/coupon/coupon-result.js");$gwx12_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_3 || [];
function gz$gwx12_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon'])
Z([[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'avatarURL']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'receive']],[[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'hasgot']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'notdraw']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_3=true;
var x=['./pages/coupon/draw-coupon.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_3_1()
var bUB=e_[x[0]].j
var oVB=_n('view')
_rz(z,oVB,'class',0,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
}
else{oXB.wxVkey=2
var fYB=_v()
_(oXB,fYB)
if(_oz(z,3,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
xWB.wxXCkey=1
oXB.wxXCkey=1
_(r,oVB)
_ic(x[1],e_,x[0],e,s,r,gg);
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/draw-coupon.wxml'] = [$gwx12_XC_3, './pages/coupon/draw-coupon.wxml'];else __wxAppCode__['pages/coupon/draw-coupon.wxml'] = $gwx12_XC_3( './pages/coupon/draw-coupon.wxml' );
	;__wxRoute = "pages/coupon/draw-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/draw-coupon.js";define("pages/coupon/draw-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e={0:{statusDesc:"receive",statusText:"恭喜您领取成功"},1:{statusDesc:"hasgot",statusText:"您已领过",infoText:["您已经领过啦","不要贪心哦～"],avatarURL:"https://p1.meituan.net/mmdb/80bc27cd666f97dcfa90abac2141ad5b12152.png"},2:{statusDesc:"empty",statusText:"抢光了",infoText:["优惠券被抢空了","下次早点来哦"],avatarURL:"https://p1.meituan.net/mmdb/85ffc348452304c7ad54de12ff35c8dd10942.png"},3:{statusDesc:"notstart",statusText:"活动未开始",infoText:["活动还没开始哦","请晚点再来"],avatarURL:"https://p1.meituan.net/mmdb/2b989c09e81932f3b501729d70da14ac12465.png"},4:{statusDesc:"end",statusText:"活动已结束",infoText:["活动已经结束啦","下次早点来哦~"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"},5:{statusDesc:"noright",statusText:"抢光了",infoText:["优惠券被抢空了","下次早点来哦"],avatarURL:"https://p1.meituan.net/mmdb/85ffc348452304c7ad54de12ff35c8dd10942.png"},99:{statusDesc:"error",statusText:"领取失败",infoText:["领取失败","请稍后再试"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"},notdraw:{statusDesc:"notdraw",infoText:["你有一个电影红包未领取"]},toohot:{statusDesc:"toohot",statusText:"火爆抢票中",infoText:["活动过于火爆","请稍后再试"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"}},a={status:e.notdraw,pageTitle:"猫眼电影优惠券"},s={status:e.toohot,pageTitle:"猫眼电影优惠券"},i={status:e[99],pageTitle:"猫眼电影优惠券"},n={status:e[5],pageTitle:"猫眼电影优惠券"},o=void 0,c=void 0,r=!1;t.MoviePage({data:{activity:a,hadTolerance:!1},val_cid:"c_emiiz61i",activity_codes:[],onLoad:function(t){wx.hideShareMenu();var e=t.activity_code,a=void 0===e?"":e;this.activity_codes=a.split(/,|，/),0===this.activity_codes.length?this.toast("活动code错误"):this.loginRefresh()},loginRefresh:function(){var e=this,i=t.get("user").token;i?(setTimeout((function(){r||(e.loading(!1),e.setData({activity:s,hadTolerance:!0}),o&&o.abort(),c&&c.abort())}),3500),this.queryCoupon(i).then((function(a){e.data.hadTolerance||("receive"===a.status.statusDesc?e.drawCoupon(a,i):(t.title(a.pageTitle),r=!0,e.setData({activity:a}),e.loading(!1),"hasgot"===a.status.statusDesc?e.receiveCouponStats(a.activityId):e.stats("b_6ukhrj7z",{activity_id:a.activityId})))}))):(this.setData({activity:a}),t.title(a.pageTitle))},queryCoupon:function(a){var c=this;return this.loading(!0),(o=t.request()).get("/market/user/center/query.json").query({channel_id:t.channelId,token:a,enter_type:4,activity_codes:JSON.stringify(this.activity_codes)}).host("api").end().then((function(t){var a=t.body,i=a.success,o=a.data,c=a.errMsg,r=a.code;if(!i){if(1===r)return s;if(6===r)return n;throw c}if(!o||!o.length||0===o.length)throw new Error("获取活动信息失败");return(o=o[0]).status=e[o.status]||e[99],o})).catch((function(t){return c.reportError({message:"领券页查询失败",error:{message:t.message,stack:t.stack}}),i}))},drawCoupon:function(a,s){var i=this,n=a.activityId,o=a.activityCode,d=a.orderId;(c=t.request()).post("/market/user/center/draw.json").send({channel_id:t.channelId,token:s,activityCode:o,activityId:n,orderId:d}).host("api").end().then((function(t){var s=t.body,o=s.success,c=s.errMsg,r=s.code;if(!o)if(1===r)a.status=e.toohot;else{if(6!==r)throw c;a.status=e[2]}return i.receiveCouponStats(n),a})).catch((function(t){return i.stats("b_6ukhrj7z",{activity_id:n}),a.status=e[99],i.reportError({message:"领券页领取失败",error:{message:t.message,stack:t.stack}}),a})).then((function(e){i.data.hadTolerance||(t.title(e.pageTitle),r=!0,i.setData({activity:e}),i.loading(!1))}))},receiveCouponStats:function(t){this.stats("b_8nydoku6",{activity_id:t}),this.stats("b_ia61ujqj",{activity_id:t})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/draw-coupon.js'});require("pages/coupon/draw-coupon.js");$gwx12_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_4 || [];
function gz$gwx12_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showNullPage']]])
Z([[7],[3,'showNullPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_4=true;
var x=['./pages/coupon/get-coupon.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_4_1()
var h1B=e_[x[0]].j
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(r,c3B)
if(_oz(z,1,e,s,gg)){c3B.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
o2B.wxXCkey=1
c3B.wxXCkey=1
h1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/get-coupon.wxml'] = [$gwx12_XC_4, './pages/coupon/get-coupon.wxml'];else __wxAppCode__['pages/coupon/get-coupon.wxml'] = $gwx12_XC_4( './pages/coupon/get-coupon.wxml' );
	;__wxRoute = "pages/coupon/get-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/get-coupon.js";define("pages/coupon/get-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=getApp();e.MoviePage({val_cid:"c_movie_j4vtjlau",data:{otherBanner:"https://p0.meituan.net/scarlett/36e188c249a68ce6efbd3730ab63e8a324800.png"},onLoad:function(t){this.opts=t,wx.hideShareMenu(),e.$user&&e.$user.token?this.initData():e.silentLogin()},onUnload:function(){this.stopInterval()},loginRefresh:function(){this.initData()},silentLoginFail:function(){var t=this;e.checkLogin((function(){t.initData()}))},getCouponRequest:function(){return e.request().post("/partner/wxAssignCoupon.json").send(this.opts).header("token",e.$user.token).host("coupon").end().then((function(t){return t.body}))},initData:function(){var e=this;this.loading(!0),this.getCouponRequest().then((function(n){e.loading(!1),n.success?(e.toast("领券成功！"),n.data.couponList&&n.data.couponList.forEach((function(t){t.value&&(t.moneyStr=t.value/100+"",t.moneyStr.length-t.moneyStr.indexOf(".")>3&&(t.moneyStr=Number(t.moneyStr).toFixed(2)),t.smallMoneyFont=t.moneyStr&&t.moneyStr.length>4)})),e.setData(t({},n.data,{loadComplete:!0,showNullPage:!1}))):(e.toast(n.errMsg&&n.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))})).catch((function(t){e.loading(!1),e.reportError(t),t.message&&(t.message.indexOf("timeout")>=0||t.message.indexOf("超时")>=0)?(e.setData({showNullPage:!0}),e.startInterval()):(e.toast("券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))}))},startInterval:function(){var e=this;this.retryTime=0,this.timer=setInterval((function(){e.retryTime>=5?e.stopInterval():(e.retryTime++,e.getCouponRequest().then((function(n){n.success?(n.data.couponList&&n.data.couponList.forEach((function(t){t.value&&(t.moneyStr=t.value/100+"",t.moneyStr.length-t.moneyStr.indexOf(".")>3&&(t.moneyStr=Number(t.moneyStr).toFixed(2)),t.smallMoneyFont=t.moneyStr&&t.moneyStr.length>4)})),e.setData(t({},n.data,{loadComplete:!0,showNullPage:!1})),e.stopInterval()):(e.toast(n.errMsg&&n.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))})))}),5e3)},stopInterval:function(){this.timer&&clearInterval(this.timer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/get-coupon.js'});require("pages/coupon/get-coupon.js");$gwx12_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_5 || [];
function gz$gwx12_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'success']])
Z([a,[3,'page '],[[2,'?:'],[[6],[[7],[3,'data']],[3,'imageUrl']],[1,'img-page'],[1,'no-img-page']]])
Z([[6],[[7],[3,'data']],[3,'imageUrl']])
Z([3,'body'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,'ok']],[[6],[[7],[3,'data']],[3,'imageUrl']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,'did']],[[6],[[7],[3,'data']],[3,'imageUrl']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,'did']],[[2,'!'],[[6],[[7],[3,'data']],[3,'imageUrl']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,'ok']],[[2,'!'],[[6],[[7],[3,'data']],[3,'imageUrl']]]])
Z([[6],[[7],[3,'data']],[3,'pageInUrl']])
Z([[2,'!'],[[7],[3,'success']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_5=true;
var x=['./pages/coupon/show-coupon.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_5_1()
var l5B=e_[x[0]].j
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',1,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,2,e,s,gg)){b9B.wxVkey=1
}
var o0B=_n('view')
_rz(z,o0B,'class',3,e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,4,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,5,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(o0B,fCC)
if(_oz(z,6,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(o0B,cDC)
if(_oz(z,7,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(o0B,hEC)
if(_oz(z,8,e,s,gg)){hEC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(e8B,o0B)
b9B.wxXCkey=1
_(a6B,e8B)
}
var t7B=_v()
_(r,t7B)
if(_oz(z,9,e,s,gg)){t7B.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
a6B.wxXCkey=1
t7B.wxXCkey=1
l5B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/show-coupon.wxml'] = [$gwx12_XC_5, './pages/coupon/show-coupon.wxml'];else __wxAppCode__['pages/coupon/show-coupon.wxml'] = $gwx12_XC_5( './pages/coupon/show-coupon.wxml' );
	;__wxRoute = "pages/coupon/show-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/show-coupon.js";define("pages/coupon/show-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../scripts/utils"),i=getApp(),a={1:["https://p0.meituan.net/scarlett/6fee72ceb139b95648d5f0210738cc7518356.png","活动过于火爆，请稍后再试"],2:["https://p0.meituan.net/scarlett/b010cd1881c3e3abb86097d2427477d921142.png","优惠券被抢空了，下次早点来哦～"],5:["https://p0.meituan.net/scarlett/6fee72ceb139b95648d5f0210738cc7518356.png","领取失败，请稍后再试"],6:["https://p0.meituan.net/scarlett/b010cd1881c3e3abb86097d2427477d921142.png","优惠券被抢空了，下次早点来哦～"],9:["https://p0.meituan.net/scarlett/4d151404e3b2609756e9cacceb06048018736.png","活动已经结束啦，下次早点来哦～"],10:["https://p0.meituan.net/scarlett/4d151404e3b2609756e9cacceb06048018736.png","活动还没开始哦，晚点来吧～"]},n={0:"ok",3:"did"};i.MoviePage({onLoad:function(t){var e=this;this.options=t;var a=t.activityId,n=t.activityCode,o=t.activity_code,c=n||o;c||a?i.checkLogin((function(){e.drawCoupon(a,c)})):this.toast("活动id或活动code错误")},gotoCoupon:function(t){var e=t.currentTarget.dataset.url;e&&i.goto(e)},gotoIndex:function(){i.goto("/pages/movie/index")},drawCoupon:function(o,c){var s=this,r={channel_id:i.channelId,token:i.$user.token,uuid:i.$uuid,ci:i.$location.city?i.$location.city.id:1,cityId:i.$location.city?i.$location.city.id:1};if(c&&(r.activityCode=c),o&&(r.activityId=o),this.options.authorization){var u=this.options;r=t({},r,{randKey:u.randKey,bizSource:u.bizSource,date:u.date,uniqueNo:u.uniqueNo,authorization:u.authorization})}this.loading(!0),i.request().post("/market/user/center/draw.json").header({uuid:i.$uuid}).send(r).host("api").end().then((function(t){s.loading(!1);var o=t.body,c=o.success,r=o.code,u=o.data,d=void 0===u?{}:u,p=[];if(c&&d&&d.couponList){d.pageTitle&&i.title(d.pageTitle);var l=!0,h=!1,y=void 0;try{for(var g,v=d.couponList[Symbol.iterator]();!(l=(g=v.next()).done);l=!0){var b=g.value;if(0===b.soldStatus){var f=(0,e.formatDate)(new Date(b.beginTime),"yyyy.MM.dd"),m=(0,e.formatDate)(new Date(b.endTime),"yyyy.MM.dd"),T=+new Date;f.slice(0,4)===m.slice(0,4)&&(m=m.slice(5)),b.expireTime="有效期"+f+"-"+m,T<b.beginTime?(b.status=0,b.buttonUrl=b.toCheckUrl):T>=b.beginTime&&T<b.endTime?(b.status=1,b.buttonUrl=b.toUseUrl):b.status=2,b.value=b.value/100,b.priceLimit=b.priceLimit?"满"+b.priceLimit/100+"元可用":"无门槛",p.push(b)}}}catch(t){h=!0,y=t}finally{try{!l&&v.return&&v.return()}finally{if(h)throw y}}d.couponList=p}s.setData({success:c,data:d,status:n[r]||"",message:a[r]||a[5]})})).catch((function(){s.setData({success:!1,message:a[5]})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/show-coupon.js'});require("pages/coupon/show-coupon.js");