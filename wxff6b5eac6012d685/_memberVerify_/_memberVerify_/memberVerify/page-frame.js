var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['memberVerify/pages/checkDetails/checkDetails.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/index/index.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/memberChoose/memberChoose.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/memberWrite/memberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/submitCheck/submitCheck.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['memberVerify/chunk_0',['memberVerify/pages/checkDetails/checkDetails',]],['memberVerify/chunk_1',['memberVerify/pages/index/index',]],['memberVerify/chunk_2',['memberVerify/pages/memberChoose/memberChoose',]],['memberVerify/chunk_3',['memberVerify/pages/memberWrite/memberWrite',]],['memberVerify/chunk_4',['memberVerify/pages/personMemberWrite/personMemberWrite',]],['memberVerify/chunk_5',['memberVerify/pages/personRoleChoose/personRoleChoose',]],['memberVerify/chunk_6',['memberVerify/pages/submitCheck/submitCheck',]],['memberVerify/chunk_7',['memberVerify/pages/unitMemberWrite/unitMemberWrite',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={"m_./memberVerify/pages/checkDetails/checkDetails.wxml:status":np_0,"m_./memberVerify/pages/memberWrite/memberWrite.wxml:status":np_1,"m_./memberVerify/pages/personRoleChoose/personRoleChoose.wxml:status":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./memberVerify/pages/checkDetails/checkDetails.wxml']={};
f_['./memberVerify/pages/checkDetails/checkDetails.wxml']['status'] =nv_require("m_./memberVerify/pages/checkDetails/checkDetails.wxml:status");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

f_['./memberVerify/pages/memberWrite/memberWrite.wxml']={};
f_['./memberVerify/pages/memberWrite/memberWrite.wxml']['status'] =nv_require("m_./memberVerify/pages/memberWrite/memberWrite.wxml:status");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

f_['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml']={};
f_['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml']['status'] =nv_require("m_./memberVerify/pages/personRoleChoose/personRoleChoose.wxml:status");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./memberVerify/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/memberVerify/');$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'check-detail-body'])
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([3,'check-detail'])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[6],[[7],[3,'detailsInfo']],[3,'memberBaseInfo']]])
Z([3,'type-title-text'])
Z([3,'实名认证'])
Z(z[3])
Z([3,'certificationCheckDetails'])
Z([3,'check-detail-info certification-info'])
Z([3,'role-info'])
Z(z[5])
Z([3,'icon-view'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'memberBaseInfoStatus']],[1,'1']],[1,'green-color'],[1,'black-color']])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'memberBaseInfoStatus']],[1,'1']],[1,'已认证'],[1,'未认证']]])
Z([3,'icon-img'])
Z([3,'../../images/form-arrows.png'])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'3']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'3']]],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'3']]],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'3']]]])
Z(z[4])
Z([3,'身份认证认证'])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'3']]])
Z([3,'personCheckDetails'])
Z([3,'check-detail-info'])
Z([3,'normalAssessor'])
Z(z[9])
Z([3,'评测员'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'3']]])
Z(z[20])
Z(z[21])
Z([3,'normalCoach'])
Z(z[9])
Z([3,'教练员'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'3']]])
Z(z[20])
Z(z[21])
Z([3,'normalPlayer'])
Z(z[9])
Z([3,'运动员'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'3']]])
Z(z[20])
Z(z[21])
Z([3,'normalReferee'])
Z(z[9])
Z([3,'裁判员'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
Z(z[2])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'3']]])
Z([3,'unitCheckDetails'])
Z(z[21])
Z([3,'teamAssociation'])
Z(z[9])
Z([3,'协会'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'3']]])
Z(z[66])
Z(z[21])
Z([3,'teamTrainOrg'])
Z(z[9])
Z([3,'培训'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'3']]])
Z(z[66])
Z(z[21])
Z([3,'teamEnterprise'])
Z(z[9])
Z([3,'企业'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'3']]])
Z(z[66])
Z(z[21])
Z([3,'teamSchool'])
Z(z[9])
Z([3,'学校'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']]]]])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'3']]])
Z(z[66])
Z(z[21])
Z([3,'teamEvaluateOrg'])
Z(z[9])
Z([3,'评测'])
Z(z[11])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']]]]])
Z(z[14])
Z(z[15])
Z([3,'btn-area'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'memberType']],[1,'1']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'memberBaseInfoStatus']],[1,'0']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'3']]]])
Z([3,'addPersonRole'])
Z([3,'add-role-btn'])
Z([3,'primary'])
Z([3,'add-btn-view'])
Z([3,'add-icon-img'])
Z([3,'../../images/add-btn.png'])
Z([3,'add-role-text'])
Z([3,'添加角色'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'memberType']],[1,'2']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'3']],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'3']]],[[2,'=='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'3']]]])
Z([3,'addUnitRole'])
Z(z[123])
Z(z[124])
Z([3,'unit-add-btn-view'])
Z(z[126])
Z(z[127])
Z(z[128])
Z([3,'添加机构角色'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./memberVerify/pages/checkDetails/checkDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
var oB=_n('view')
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',4,e,s,gg)
var eN=_oz(z,5,e,s,gg)
_(tM,eN)
_(cF,tM)
}
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
var bO=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',9,e,s,gg)
var xQ=_oz(z,10,e,s,gg)
_(oP,xQ)
_(bO,oP)
var oR=_n('view')
_rz(z,oR,'class',11,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',12,e,s,gg)
var cT=_oz(z,13,e,s,gg)
_(fS,cT)
_(oR,fS)
var hU=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oR,hU)
_(bO,oR)
_(hG,bO)
}
var oH=_v()
_(fE,oH)
if(_oz(z,16,e,s,gg)){oH.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',17,e,s,gg)
var cW=_oz(z,18,e,s,gg)
_(oV,cW)
_(oH,oV)
}
var cI=_v()
_(fE,cI)
if(_oz(z,19,e,s,gg)){cI.wxVkey=1
var oX=_mz(z,'view',['bindtap',20,'class',1,'id',2],[],e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',23,e,s,gg)
var aZ=_oz(z,24,e,s,gg)
_(lY,aZ)
_(oX,lY)
var t1=_n('view')
_rz(z,t1,'class',25,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',26,e,s,gg)
var b3=_oz(z,27,e,s,gg)
_(e2,b3)
_(t1,e2)
var o4=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(t1,o4)
_(oX,t1)
_(cI,oX)
}
var oJ=_v()
_(fE,oJ)
if(_oz(z,30,e,s,gg)){oJ.wxVkey=1
var x5=_mz(z,'view',['bindtap',31,'class',1,'id',2],[],e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',34,e,s,gg)
var f7=_oz(z,35,e,s,gg)
_(o6,f7)
_(x5,o6)
var c8=_n('view')
_rz(z,c8,'class',36,e,s,gg)
var h9=_n('view')
_rz(z,h9,'class',37,e,s,gg)
var o0=_oz(z,38,e,s,gg)
_(h9,o0)
_(c8,h9)
var cAB=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(c8,cAB)
_(x5,c8)
_(oJ,x5)
}
var lK=_v()
_(fE,lK)
if(_oz(z,41,e,s,gg)){lK.wxVkey=1
var oBB=_mz(z,'view',['bindtap',42,'class',1,'id',2],[],e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',45,e,s,gg)
var aDB=_oz(z,46,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
var tEB=_n('view')
_rz(z,tEB,'class',47,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',48,e,s,gg)
var bGB=_oz(z,49,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(tEB,oHB)
_(oBB,tEB)
_(lK,oBB)
}
var aL=_v()
_(fE,aL)
if(_oz(z,52,e,s,gg)){aL.wxVkey=1
var xIB=_mz(z,'view',['bindtap',53,'class',1,'id',2],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',56,e,s,gg)
var fKB=_oz(z,57,e,s,gg)
_(oJB,fKB)
_(xIB,oJB)
var cLB=_n('view')
_rz(z,cLB,'class',58,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',59,e,s,gg)
var oNB=_oz(z,60,e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
var cOB=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(cLB,cOB)
_(xIB,cLB)
_(aL,xIB)
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(oD,fE)
}
else if(_oz(z,63,e,s,gg)){oD.wxVkey=2
var oPB=_n('view')
_rz(z,oPB,'class',64,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,65,e,s,gg)){lQB.wxVkey=1
var oVB=_mz(z,'view',['bindtap',66,'class',1,'id',2],[],e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',69,e,s,gg)
var oXB=_oz(z,70,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
var fYB=_n('view')
_rz(z,fYB,'class',71,e,s,gg)
var cZB=_n('view')
_rz(z,cZB,'class',72,e,s,gg)
var h1B=_oz(z,73,e,s,gg)
_(cZB,h1B)
_(fYB,cZB)
var o2B=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(fYB,o2B)
_(oVB,fYB)
_(lQB,oVB)
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,76,e,s,gg)){aRB.wxVkey=1
var c3B=_mz(z,'view',['bindtap',77,'class',1,'id',2],[],e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',80,e,s,gg)
var l5B=_oz(z,81,e,s,gg)
_(o4B,l5B)
_(c3B,o4B)
var a6B=_n('view')
_rz(z,a6B,'class',82,e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',83,e,s,gg)
var e8B=_oz(z,84,e,s,gg)
_(t7B,e8B)
_(a6B,t7B)
var b9B=_mz(z,'image',['class',85,'src',1],[],e,s,gg)
_(a6B,b9B)
_(c3B,a6B)
_(aRB,c3B)
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,87,e,s,gg)){tSB.wxVkey=1
var o0B=_mz(z,'view',['bindtap',88,'class',1,'id',2],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',91,e,s,gg)
var oBC=_oz(z,92,e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
var fCC=_n('view')
_rz(z,fCC,'class',93,e,s,gg)
var cDC=_n('view')
_rz(z,cDC,'class',94,e,s,gg)
var hEC=_oz(z,95,e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
var oFC=_mz(z,'image',['class',96,'src',1],[],e,s,gg)
_(fCC,oFC)
_(o0B,fCC)
_(tSB,o0B)
}
var eTB=_v()
_(oPB,eTB)
if(_oz(z,98,e,s,gg)){eTB.wxVkey=1
var cGC=_mz(z,'view',['bindtap',99,'class',1,'id',2],[],e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',102,e,s,gg)
var lIC=_oz(z,103,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
var aJC=_n('view')
_rz(z,aJC,'class',104,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',105,e,s,gg)
var eLC=_oz(z,106,e,s,gg)
_(tKC,eLC)
_(aJC,tKC)
var bMC=_mz(z,'image',['class',107,'src',1],[],e,s,gg)
_(aJC,bMC)
_(cGC,aJC)
_(eTB,cGC)
}
var bUB=_v()
_(oPB,bUB)
if(_oz(z,109,e,s,gg)){bUB.wxVkey=1
var oNC=_mz(z,'view',['bindtap',110,'class',1,'id',2],[],e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',113,e,s,gg)
var oPC=_oz(z,114,e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
var fQC=_n('view')
_rz(z,fQC,'class',115,e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',116,e,s,gg)
var hSC=_oz(z,117,e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
var oTC=_mz(z,'image',['class',118,'src',1],[],e,s,gg)
_(fQC,oTC)
_(oNC,fQC)
_(bUB,oNC)
}
lQB.wxXCkey=1
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(oD,oPB)
}
var cUC=_n('view')
_rz(z,cUC,'class',120,e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,121,e,s,gg)){oVC.wxVkey=1
var lWC=_mz(z,'button',['bindtap',122,'class',1,'type',2],[],e,s,gg)
var aXC=_n('view')
_rz(z,aXC,'class',125,e,s,gg)
var tYC=_mz(z,'image',['class',126,'src',1],[],e,s,gg)
_(aXC,tYC)
var eZC=_n('view')
_rz(z,eZC,'class',128,e,s,gg)
var b1C=_oz(z,129,e,s,gg)
_(eZC,b1C)
_(aXC,eZC)
_(lWC,aXC)
_(oVC,lWC)
}
else if(_oz(z,130,e,s,gg)){oVC.wxVkey=2
var o2C=_mz(z,'button',['bindtap',131,'class',1,'type',2],[],e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',134,e,s,gg)
var o4C=_mz(z,'image',['class',135,'src',1],[],e,s,gg)
_(x3C,o4C)
var f5C=_n('view')
_rz(z,f5C,'class',137,e,s,gg)
var c6C=_oz(z,138,e,s,gg)
_(f5C,c6C)
_(x3C,f5C)
_(o2C,x3C)
_(oVC,o2C)
}
oVC.wxXCkey=1
_(xC,cUC)
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/checkDetails/checkDetails.wxml'] = [$gwx10_XC_0, './memberVerify/pages/checkDetails/checkDetails.wxml'];else __wxAppCode__['memberVerify/pages/checkDetails/checkDetails.wxml'] = $gwx10_XC_0( './memberVerify/pages/checkDetails/checkDetails.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/checkDetails/checkDetails.wxss'] = setCssToHead(["body{background:#f4f4f4}\n.",[1],"icon-img{height:",[0,50],";width:",[0,50],"}\n.",[1],"add-role-btn{background-color:#2ab08b!important}\n.",[1],"add-icon-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"type-title-text{color:#9c9c9c;font-size:",[0,32],";font-weight:400;height:",[0,90],";line-height:",[0,90],";margin-left:",[0,30],"}\n.",[1],"check-detail-info{background:#fff;border-bottom:",[0,1]," solid #e3e3e3;box-shadow:",[0,0]," ",[0,2]," ",[0,13]," ",[0,0]," rgba(187,192,205,.05);-webkit-justify-content:flex-end;justify-content:flex-end;padding:",[0,30],"}\n.",[1],"check-detail-info,.",[1],"icon-view{display:-webkit-flex;display:flex}\n.",[1],"icon-view{line-height:",[0,50],";margin-left:auto;margin-right:",[0,10],"}\n.",[1],"btn-area{bottom:",[0,72],";left:0;margin:0 auto;position:fixed;right:0;width:90%}\n.",[1],"add-role-text{margin-left:",[0,16],"}\n.",[1],"add-btn-view,.",[1],"unit-add-btn-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin:0 auto}\n.",[1],"add-btn-view{width:",[0,250],"}\n.",[1],"unit-add-btn-view{width:",[0,320],"}\n.",[1],"green-color{color:#2ab08b}\n.",[1],"yellow-color{color:#fe9d55}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/checkDetails/checkDetails.wxss:1:1)",{path:"./memberVerify/pages/checkDetails/checkDetails.wxss"});
}$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isRegister']])
Z([3,'verify-body'])
Z([3,'img-view'])
Z([3,'login-img'])
Z([3,'../../images/sharewechat.png'])
Z([3,'form-view'])
Z([3,'item phone-item'])
Z([3,'icon-img'])
Z([3,'../../images/phone.png'])
Z([3,'inputValue'])
Z([3,'phone-input'])
Z([1,true])
Z([3,'fieldPhone'])
Z([3,'11'])
Z([3,'输入手机号'])
Z([3,'number'])
Z([[6],[[7],[3,'registerInfo']],[3,'phone']])
Z([3,'item code-item'])
Z(z[7])
Z([3,'../../images/message-code.png'])
Z(z[9])
Z([3,'code-input'])
Z([3,'fieldCode'])
Z([3,'短信验证码'])
Z([[7],[3,'showCodeBtn']])
Z([3,'clickSendCode'])
Z([3,'send-code-btn'])
Z([3,'mini'])
Z([3,'default'])
Z([3,'发送验证码'])
Z([3,'text-code-btn'])
Z(z[27])
Z(z[28])
Z([a,[[2,'+'],[[7],[3,'count']],[1,'s 后重新获取']]])
Z([3,'item password-item'])
Z(z[7])
Z([3,'../../images/password.png'])
Z(z[9])
Z([3,'password-input'])
Z([3,'fieldPassword'])
Z([[7],[3,'hidePwdFlag']])
Z([3,'确认登录密码'])
Z([3,'text'])
Z([[7],[3,'pwd']])
Z([3,'item password-verify-item'])
Z(z[7])
Z(z[36])
Z(z[9])
Z([3,'password-verify-input'])
Z([3,'fieldConfirmPwd'])
Z([3,'再次确认登录密码'])
Z([3,'password'])
Z([3,'btn-area'])
Z([3,'clickSubmit'])
Z([3,'submit-btn'])
Z([3,'primary'])
Z([3,'确认'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./memberVerify/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var o8C=_v()
_(r,o8C)
if(_oz(z,0,e,s,gg)){o8C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',1,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',2,e,s,gg)
var lAD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
var aBD=_n('view')
_rz(z,aBD,'class',5,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',6,e,s,gg)
var eDD=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(tCD,eDD)
var bED=_mz(z,'input',['bindchange',9,'class',1,'disabled',2,'id',3,'maxlength',4,'placeholder',5,'type',6,'value',7],[],e,s,gg)
_(tCD,bED)
_(aBD,tCD)
var oFD=_n('view')
_rz(z,oFD,'class',17,e,s,gg)
var oHD=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(oFD,oHD)
var fID=_mz(z,'input',['bindchange',20,'class',1,'id',2,'placeholder',3],[],e,s,gg)
_(oFD,fID)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,24,e,s,gg)){xGD.wxVkey=1
var cJD=_mz(z,'button',['bindtap',25,'class',1,'size',2,'type',3],[],e,s,gg)
var hKD=_oz(z,29,e,s,gg)
_(cJD,hKD)
_(xGD,cJD)
}
else{xGD.wxVkey=2
var oLD=_mz(z,'button',['class',30,'size',1,'type',2],[],e,s,gg)
var cMD=_oz(z,33,e,s,gg)
_(oLD,cMD)
_(xGD,oLD)
}
xGD.wxXCkey=1
_(aBD,oFD)
var oND=_n('view')
_rz(z,oND,'class',34,e,s,gg)
var lOD=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(oND,lOD)
var aPD=_mz(z,'input',['bindchange',37,'class',1,'id',2,'password',3,'placeholder',4,'type',5,'value',6],[],e,s,gg)
_(oND,aPD)
_(aBD,oND)
var tQD=_n('view')
_rz(z,tQD,'class',44,e,s,gg)
var eRD=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
_(tQD,eRD)
var bSD=_mz(z,'input',['bindchange',47,'class',1,'id',2,'placeholder',3,'type',4],[],e,s,gg)
_(tQD,bSD)
_(aBD,tQD)
var oTD=_n('view')
_rz(z,oTD,'class',52,e,s,gg)
var xUD=_mz(z,'button',['bindtap',53,'class',1,'type',2],[],e,s,gg)
var oVD=_oz(z,56,e,s,gg)
_(xUD,oVD)
_(oTD,xUD)
_(aBD,oTD)
_(c9C,aBD)
_(o8C,c9C)
}
o8C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/index/index.wxml'] = [$gwx10_XC_1, './memberVerify/pages/index/index.wxml'];else __wxAppCode__['memberVerify/pages/index/index.wxml'] = $gwx10_XC_1( './memberVerify/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/index/index.wxss'] = setCssToHead([".",[1],"verify-body{padding:",[0,40],"}\n.",[1],"img-view{margin-bottom:",[0,40],";text-align:center}\n.",[1],"form-view .",[1],"item{border-bottom:",[0,1]," solid #e3e3e3;display:-webkit-flex;display:flex;line-height:",[0,104],";margin-bottom:",[0,30],";padding-bottom:",[0,20],"}\n.",[1],"icon-img{height:",[0,48],";margin-right:",[0,30],";width:",[0,48],"}\n.",[1],"eye-img{height:",[0,30],";width:",[0,50],"}\n.",[1],"eye-view{margin-left:auto;margin-right:",[0,10],"}\n.",[1],"login-img{height:",[0,200],";width:",[0,200],"}\n.",[1],"send-code-btn,.",[1],"text-code-btn{background-color:initial!important;color:#ababb1!important;font-weight:400;height:",[0,50],";line-height:",[0,60],"!important}\n.",[1],"send-code-btn{width:",[0,300],"}\n.",[1],"send-code-btn::after,.",[1],"text-code-btn::after{border:0}\n.",[1],"text-code-btn{width:",[0,360],"}\n.",[1],"code-input,.",[1],"password-input,.",[1],"password-verify-input,.",[1],"phone-input{font-size:",[0,30],";font-weight:400;line-height:",[0,30],"}\n.",[1],"btn-area{margin-top:",[0,120],"}\n.",[1],"submit-btn{background-color:#2ab08b!important}\n",],undefined,{path:"./memberVerify/pages/index/index.wxss"});
}$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'member-choose-body'])
Z([3,'member-view person-member-view'])
Z([3,'img-view'])
Z([3,'member-img'])
Z([3,'../../images/person-member.png'])
Z([3,'chooseMemberNext'])
Z([3,'person-member-btn'])
Z([[7],[3,'buttonClicked']])
Z([3,'personMember'])
Z([3,'primary'])
Z([3,'我是个人用户'])
Z([3,'member-view'])
Z(z[2])
Z(z[3])
Z([3,'../../images/unit-member.png'])
Z(z[5])
Z([3,'member-member-btn'])
Z(z[7])
Z([3,'unitMember'])
Z(z[9])
Z([3,'我是企业用户'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./memberVerify/pages/memberChoose/memberChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var cXD=_n('view')
_rz(z,cXD,'class',0,e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',1,e,s,gg)
var oZD=_n('view')
_rz(z,oZD,'class',2,e,s,gg)
var c1D=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oZD,c1D)
_(hYD,oZD)
var o2D=_mz(z,'button',['bindtap',5,'class',1,'disabled',2,'id',3,'type',4],[],e,s,gg)
var l3D=_oz(z,10,e,s,gg)
_(o2D,l3D)
_(hYD,o2D)
_(cXD,hYD)
var a4D=_n('view')
_rz(z,a4D,'class',11,e,s,gg)
var t5D=_n('view')
_rz(z,t5D,'class',12,e,s,gg)
var e6D=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_mz(z,'button',['bindtap',15,'class',1,'disabled',2,'id',3,'type',4],[],e,s,gg)
var o8D=_oz(z,20,e,s,gg)
_(b7D,o8D)
_(a4D,b7D)
_(cXD,a4D)
_(r,cXD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/memberChoose/memberChoose.wxml'] = [$gwx10_XC_2, './memberVerify/pages/memberChoose/memberChoose.wxml'];else __wxAppCode__['memberVerify/pages/memberChoose/memberChoose.wxml'] = $gwx10_XC_2( './memberVerify/pages/memberChoose/memberChoose.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/memberChoose/memberChoose.wxss'] = setCssToHead(["body{background:#f4f4f4}\n.",[1],"member-choose-body{padding:",[0,60]," ",[0,40]," ",[0,40],"}\n.",[1],"img-view{padding:",[0,30]," ",[0,0],"}\n.",[1],"person-member-view{margin-bottom:",[0,40],"}\n.",[1],"member-view{background:#fff;border-radius:",[0,16],";box-shadow:",[0,0]," ",[0,6]," ",[0,24]," ",[0,0]," hsla(0,0%,80%,.1);height:",[0,400],";text-align:center;width:",[0,654],"}\n.",[1],"member-img{height:",[0,200],";width:",[0,360],"}\n.",[1],"member-member-btn,.",[1],"person-member-btn{border-radius:",[0,36],";color:#fff;font-size:",[0,30],";font-weight:400;height:",[0,72],";text-align:center;width:",[0,300],"}\n.",[1],"person-member-btn{background:#2ab08b!important}\n.",[1],"member-member-btn{background:#557dfe!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/memberChoose/memberChoose.wxss:1:1)",{path:"./memberVerify/pages/memberChoose/memberChoose.wxss"});
}$gwx10_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_3 || [];
function gz$gwx10_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'memberBaseInfoDisabled']],[[2,'=='],[[7],[3,'memberBaseInfoStatus']],[1,'1']]]])
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([3,'pro-img'])
Z([3,'../../images/process-underway.png'])
Z([3,'line-view'])
Z([3,'line'])
Z(z[5])
Z([3,'../../images/process-no-begin.png'])
Z(z[7])
Z(z[8])
Z(z[5])
Z(z[10])
Z(z[7])
Z(z[8])
Z(z[5])
Z(z[10])
Z([3,'progress-text'])
Z([3,'pro-first-text'])
Z([3,'实名认证'])
Z([3,'pro-text'])
Z([3,'角色选择'])
Z(z[22])
Z([3,'身份信息'])
Z(z[22])
Z([3,'提交成功'])
Z([3,'item'])
Z([3,'filed-text'])
Z([3,'姓名'])
Z([3,'inputValue'])
Z([[7],[3,'memberBaseInfoDisabled']])
Z([3,'fieldName'])
Z([3,'请输入姓名'])
Z([3,'text'])
Z([[6],[[7],[3,'memberInfo']],[3,'name']])
Z(z[28])
Z(z[29])
Z([3,'性别'])
Z(z[31])
Z(z[32])
Z([3,'fieldSex'])
Z([[7],[3,'sexArray']])
Z([3,'label'])
Z([[7],[3,'sexIndex']])
Z([[2,'!='],[[7],[3,'sexIndex']],[1,'-1']])
Z([3,'picker'])
Z([a,[[6],[[6],[[7],[3,'sexArray']],[[7],[3,'sexIndex']]],[3,'label']]])
Z([3,'picker-placeholder'])
Z([3,'请选择性别'])
Z(z[2])
Z([3,'arrows-view'])
Z([3,'arrows-img'])
Z([3,'../../images/form-arrows.png'])
Z(z[28])
Z(z[29])
Z([3,'出生日期'])
Z(z[31])
Z(z[32])
Z([3,''])
Z([3,'fieldBirthday'])
Z([3,'date'])
Z(z[60])
Z([[6],[[7],[3,'memberInfo']],[3,'birthday']])
Z(z[47])
Z(z[64])
Z([3,'section__title'])
Z([a,[[6],[[7],[3,'memberInfo']],[3,'birthday']]])
Z(z[49])
Z([3,'选择出生日期'])
Z(z[2])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[28])
Z(z[29])
Z([3,'民族'])
Z(z[31])
Z(z[32])
Z([3,'fieldNation'])
Z([[7],[3,'nationArray']])
Z(z[44])
Z([[7],[3,'nationIndex']])
Z([[2,'!='],[[7],[3,'nationIndex']],[1,'-1']])
Z(z[47])
Z([a,[[6],[[6],[[7],[3,'nationArray']],[[7],[3,'nationIndex']]],[3,'label']]])
Z(z[49])
Z([3,'请选择民族'])
Z(z[2])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[28])
Z(z[29])
Z([3,'国籍'])
Z(z[31])
Z(z[32])
Z([3,'fieldNationality'])
Z([[7],[3,'nationalityArray']])
Z(z[44])
Z([[7],[3,'nationalityIndex']])
Z([[2,'!='],[[7],[3,'nationalityIndex']],[1,'-1']])
Z(z[47])
Z([a,[[6],[[6],[[7],[3,'nationalityArray']],[[7],[3,'nationalityIndex']]],[3,'label']]])
Z(z[49])
Z([3,'请选择国籍'])
Z(z[2])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[28])
Z(z[29])
Z([3,'证件类型'])
Z(z[31])
Z(z[32])
Z([3,'fieldIdType'])
Z([[7],[3,'cardTypeArray']])
Z(z[44])
Z([[7],[3,'cardTypeIndex']])
Z([[2,'!='],[[7],[3,'cardTypeIndex']],[1,'-1']])
Z(z[47])
Z([a,[[6],[[6],[[7],[3,'cardTypeArray']],[[7],[3,'cardTypeIndex']]],[3,'label']]])
Z(z[49])
Z([3,'请选择证件类型'])
Z(z[2])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[28])
Z(z[29])
Z([3,'身份证号'])
Z(z[31])
Z(z[32])
Z([3,'fieldIdcard'])
Z([3,'请输入身份证号'])
Z(z[35])
Z([[6],[[7],[3,'memberInfo']],[3,'cardNum']])
Z(z[28])
Z(z[29])
Z([3,'居住地'])
Z(z[31])
Z(z[32])
Z([3,'fieldRegion'])
Z([3,'region'])
Z([[7],[3,'region']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'region']],[1,0]],[1,'省']],[1,'region-placeholder'],[1,'picker']])
Z([a,[[6],[[7],[3,'region']],[1,0]],[3,' - '],[[6],[[7],[3,'region']],[1,1]],[3,' - '],[[6],[[7],[3,'region']],[1,2]]])
Z(z[2])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[28])
Z(z[29])
Z([3,'详细地址'])
Z(z[31])
Z(z[32])
Z([3,'fieldAddress'])
Z([3,'请输入详细地址'])
Z(z[35])
Z([[6],[[7],[3,'memberInfo']],[3,'address']])
Z([[6],[[7],[3,'memberInfo']],[3,'cardPicFront']])
Z([3,'item list_img_padding idcard-view'])
Z(z[29])
Z([3,'身份证照片(正面)'])
Z(z[2])
Z([3,'imgs-wrap right_width idcard-img'])
Z(z[161])
Z(z[31])
Z([3,'cardPicFront'])
Z([3,'scaleToFill'])
Z([3,'images'])
Z(z[161])
Z([3,'border:none;height:100%;width:100%;'])
Z(z[161])
Z(z[166])
Z(z[161])
Z(z[170])
Z(z[171])
Z(z[161])
Z(z[173])
Z(z[161])
Z(z[162])
Z(z[29])
Z(z[164])
Z(z[31])
Z(z[166])
Z(z[169])
Z([3,'front-img'])
Z([3,'../../images/idcard-front.png'])
Z([3,'camera-img'])
Z([3,'../../images/camera.png'])
Z([[6],[[7],[3,'memberInfo']],[3,'cardPicBack']])
Z(z[162])
Z(z[29])
Z([3,'身份证照片(背面)'])
Z(z[2])
Z(z[166])
Z(z[192])
Z(z[31])
Z([3,'cardPicBack'])
Z(z[170])
Z(z[171])
Z(z[192])
Z(z[173])
Z(z[192])
Z(z[166])
Z(z[192])
Z(z[170])
Z(z[171])
Z(z[192])
Z(z[173])
Z(z[192])
Z(z[162])
Z(z[29])
Z(z[195])
Z(z[31])
Z(z[166])
Z(z[200])
Z(z[188])
Z([3,'../../images/idcard-back.png'])
Z(z[190])
Z(z[191])
Z(z[2])
Z([3,'btn-area'])
Z([3,'clickCertification'])
Z([3,'submit-btn'])
Z([3,'primary'])
Z([3,'下一步'])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
Z(z[1])
Z([3,'person-info-progress'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[5])
Z(z[10])
Z(z[7])
Z(z[8])
Z(z[5])
Z(z[10])
Z(z[19])
Z([3,'unit-first-text'])
Z([3,'机构角色'])
Z([3,'unit-text'])
Z([3,'资料提交'])
Z(z[246])
Z(z[27])
Z([3,'radio-view'])
Z([3,'radioChange'])
Z([[7],[3,'unitMemberRoleTypeArray']])
Z([3,'value'])
Z([3,'member-rado-label'])
Z([3,'member-role-img'])
Z([3,'role-img'])
Z([[6],[[7],[3,'item']],[3,'roleImg']])
Z([3,'member-rado-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z([3,'member-rado-view pro-msg-info'])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'item']],[3,'roleStatus']]]]])
Z([3,'member-rado-view'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z(z[224])
Z([3,'clickUnitMemberNext'])
Z(z[226])
Z([[7],[3,'buttonClicked']])
Z(z[227])
Z(z[228])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_3=true;
var x=['./memberVerify/pages/memberWrite/memberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_3_1()
var o0D=_v()
_(r,o0D)
if(_oz(z,0,e,s,gg)){o0D.wxVkey=1
var fAE=_n('view')
var hCE=_n('view')
_rz(z,hCE,'class',1,e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,2,e,s,gg)){oDE.wxVkey=1
var lGE=_n('view')
_rz(z,lGE,'class',3,e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',4,e,s,gg)
var tIE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(aHE,tIE)
var eJE=_n('view')
_rz(z,eJE,'class',7,e,s,gg)
var bKE=_n('view')
_rz(z,bKE,'class',8,e,s,gg)
_(eJE,bKE)
_(aHE,eJE)
var oLE=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(aHE,oLE)
var xME=_n('view')
_rz(z,xME,'class',11,e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',12,e,s,gg)
_(xME,oNE)
_(aHE,xME)
var fOE=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(aHE,fOE)
var cPE=_n('view')
_rz(z,cPE,'class',15,e,s,gg)
var hQE=_n('view')
_rz(z,hQE,'class',16,e,s,gg)
_(cPE,hQE)
_(aHE,cPE)
var oRE=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(aHE,oRE)
_(lGE,aHE)
var cSE=_n('view')
_rz(z,cSE,'class',19,e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',20,e,s,gg)
var lUE=_oz(z,21,e,s,gg)
_(oTE,lUE)
_(cSE,oTE)
var aVE=_n('view')
_rz(z,aVE,'class',22,e,s,gg)
var tWE=_oz(z,23,e,s,gg)
_(aVE,tWE)
_(cSE,aVE)
var eXE=_n('view')
_rz(z,eXE,'class',24,e,s,gg)
var bYE=_oz(z,25,e,s,gg)
_(eXE,bYE)
_(cSE,eXE)
var oZE=_n('view')
_rz(z,oZE,'class',26,e,s,gg)
var x1E=_oz(z,27,e,s,gg)
_(oZE,x1E)
_(cSE,oZE)
_(lGE,cSE)
_(oDE,lGE)
}
var o2E=_n('view')
_rz(z,o2E,'class',28,e,s,gg)
var f3E=_n('text')
_rz(z,f3E,'class',29,e,s,gg)
var c4E=_oz(z,30,e,s,gg)
_(f3E,c4E)
_(o2E,f3E)
var h5E=_mz(z,'input',['bindchange',31,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(o2E,h5E)
_(hCE,o2E)
var o6E=_n('view')
_rz(z,o6E,'class',37,e,s,gg)
var o8E=_n('text')
_rz(z,o8E,'class',38,e,s,gg)
var l9E=_oz(z,39,e,s,gg)
_(o8E,l9E)
_(o6E,o8E)
var a0E=_mz(z,'picker',['bindchange',40,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,46,e,s,gg)){tAF.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',47,e,s,gg)
var bCF=_oz(z,48,e,s,gg)
_(eBF,bCF)
_(tAF,eBF)
}
else{tAF.wxVkey=2
var oDF=_n('view')
_rz(z,oDF,'class',49,e,s,gg)
var xEF=_oz(z,50,e,s,gg)
_(oDF,xEF)
_(tAF,oDF)
}
tAF.wxXCkey=1
_(o6E,a0E)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,51,e,s,gg)){c7E.wxVkey=1
var oFF=_n('view')
_rz(z,oFF,'class',52,e,s,gg)
var fGF=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(oFF,fGF)
_(c7E,oFF)
}
c7E.wxXCkey=1
_(hCE,o6E)
var cHF=_n('view')
_rz(z,cHF,'class',55,e,s,gg)
var oJF=_n('text')
_rz(z,oJF,'class',56,e,s,gg)
var cKF=_oz(z,57,e,s,gg)
_(oJF,cKF)
_(cHF,oJF)
var oLF=_mz(z,'picker',['bindchange',58,'disabled',1,'end',2,'id',3,'mode',4,'start',5,'value',6],[],e,s,gg)
var lMF=_n('view')
_rz(z,lMF,'class',65,e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,66,e,s,gg)){aNF.wxVkey=1
var tOF=_n('view')
_rz(z,tOF,'class',67,e,s,gg)
var ePF=_oz(z,68,e,s,gg)
_(tOF,ePF)
_(aNF,tOF)
}
else{aNF.wxVkey=2
var bQF=_n('view')
_rz(z,bQF,'class',69,e,s,gg)
var oRF=_oz(z,70,e,s,gg)
_(bQF,oRF)
_(aNF,bQF)
}
aNF.wxXCkey=1
_(oLF,lMF)
_(cHF,oLF)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,71,e,s,gg)){hIF.wxVkey=1
var xSF=_n('view')
_rz(z,xSF,'class',72,e,s,gg)
var oTF=_mz(z,'image',['class',73,'src',1],[],e,s,gg)
_(xSF,oTF)
_(hIF,xSF)
}
hIF.wxXCkey=1
_(hCE,cHF)
var fUF=_n('view')
_rz(z,fUF,'class',75,e,s,gg)
var hWF=_n('text')
_rz(z,hWF,'class',76,e,s,gg)
var oXF=_oz(z,77,e,s,gg)
_(hWF,oXF)
_(fUF,hWF)
var cYF=_mz(z,'picker',['bindchange',78,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,84,e,s,gg)){oZF.wxVkey=1
var l1F=_n('view')
_rz(z,l1F,'class',85,e,s,gg)
var a2F=_oz(z,86,e,s,gg)
_(l1F,a2F)
_(oZF,l1F)
}
else{oZF.wxVkey=2
var t3F=_n('view')
_rz(z,t3F,'class',87,e,s,gg)
var e4F=_oz(z,88,e,s,gg)
_(t3F,e4F)
_(oZF,t3F)
}
oZF.wxXCkey=1
_(fUF,cYF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,89,e,s,gg)){cVF.wxVkey=1
var b5F=_n('view')
_rz(z,b5F,'class',90,e,s,gg)
var o6F=_mz(z,'image',['class',91,'src',1],[],e,s,gg)
_(b5F,o6F)
_(cVF,b5F)
}
cVF.wxXCkey=1
_(hCE,fUF)
var x7F=_n('view')
_rz(z,x7F,'class',93,e,s,gg)
var f9F=_n('text')
_rz(z,f9F,'class',94,e,s,gg)
var c0F=_oz(z,95,e,s,gg)
_(f9F,c0F)
_(x7F,f9F)
var hAG=_mz(z,'picker',['bindchange',96,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,102,e,s,gg)){oBG.wxVkey=1
var cCG=_n('view')
_rz(z,cCG,'class',103,e,s,gg)
var oDG=_oz(z,104,e,s,gg)
_(cCG,oDG)
_(oBG,cCG)
}
else{oBG.wxVkey=2
var lEG=_n('view')
_rz(z,lEG,'class',105,e,s,gg)
var aFG=_oz(z,106,e,s,gg)
_(lEG,aFG)
_(oBG,lEG)
}
oBG.wxXCkey=1
_(x7F,hAG)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,107,e,s,gg)){o8F.wxVkey=1
var tGG=_n('view')
_rz(z,tGG,'class',108,e,s,gg)
var eHG=_mz(z,'image',['class',109,'src',1],[],e,s,gg)
_(tGG,eHG)
_(o8F,tGG)
}
o8F.wxXCkey=1
_(hCE,x7F)
var bIG=_n('view')
_rz(z,bIG,'class',111,e,s,gg)
var xKG=_n('text')
_rz(z,xKG,'class',112,e,s,gg)
var oLG=_oz(z,113,e,s,gg)
_(xKG,oLG)
_(bIG,xKG)
var fMG=_mz(z,'picker',['bindchange',114,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,120,e,s,gg)){cNG.wxVkey=1
var hOG=_n('view')
_rz(z,hOG,'class',121,e,s,gg)
var oPG=_oz(z,122,e,s,gg)
_(hOG,oPG)
_(cNG,hOG)
}
else{cNG.wxVkey=2
var cQG=_n('view')
_rz(z,cQG,'class',123,e,s,gg)
var oRG=_oz(z,124,e,s,gg)
_(cQG,oRG)
_(cNG,cQG)
}
cNG.wxXCkey=1
_(bIG,fMG)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,125,e,s,gg)){oJG.wxVkey=1
var lSG=_n('view')
_rz(z,lSG,'class',126,e,s,gg)
var aTG=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(lSG,aTG)
_(oJG,lSG)
}
oJG.wxXCkey=1
_(hCE,bIG)
var tUG=_n('view')
_rz(z,tUG,'class',129,e,s,gg)
var eVG=_n('text')
_rz(z,eVG,'class',130,e,s,gg)
var bWG=_oz(z,131,e,s,gg)
_(eVG,bWG)
_(tUG,eVG)
var oXG=_mz(z,'input',['bindinput',132,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(tUG,oXG)
_(hCE,tUG)
var xYG=_n('view')
_rz(z,xYG,'class',138,e,s,gg)
var f1G=_n('text')
_rz(z,f1G,'class',139,e,s,gg)
var c2G=_oz(z,140,e,s,gg)
_(f1G,c2G)
_(xYG,f1G)
var h3G=_mz(z,'picker',['bindchange',141,'disabled',1,'id',2,'mode',3,'value',4],[],e,s,gg)
var o4G=_n('view')
_rz(z,o4G,'class',146,e,s,gg)
var c5G=_oz(z,147,e,s,gg)
_(o4G,c5G)
_(h3G,o4G)
_(xYG,h3G)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,148,e,s,gg)){oZG.wxVkey=1
var o6G=_n('view')
_rz(z,o6G,'class',149,e,s,gg)
var l7G=_mz(z,'image',['class',150,'src',1],[],e,s,gg)
_(o6G,l7G)
_(oZG,o6G)
}
oZG.wxXCkey=1
_(hCE,xYG)
var a8G=_n('view')
_rz(z,a8G,'class',152,e,s,gg)
var t9G=_n('text')
_rz(z,t9G,'class',153,e,s,gg)
var e0G=_oz(z,154,e,s,gg)
_(t9G,e0G)
_(a8G,t9G)
var bAH=_mz(z,'input',['bindchange',155,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(a8G,bAH)
_(hCE,a8G)
var cEE=_v()
_(hCE,cEE)
if(_oz(z,161,e,s,gg)){cEE.wxVkey=1
var oBH=_n('view')
_rz(z,oBH,'class',162,e,s,gg)
var oDH=_n('text')
_rz(z,oDH,'class',163,e,s,gg)
var fEH=_oz(z,164,e,s,gg)
_(oDH,fEH)
_(oBH,oDH)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,165,e,s,gg)){xCH.wxVkey=1
var cFH=_n('view')
_rz(z,cFH,'class',166,e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,167,e,s,gg)){hGH.wxVkey=1
var oHH=_mz(z,'image',['bindtap',168,'id',1,'mode',2,'name',3,'src',4,'style',5,'value',6],[],e,s,gg)
_(hGH,oHH)
}
hGH.wxXCkey=1
_(xCH,cFH)
}
else{xCH.wxVkey=2
var cIH=_n('view')
_rz(z,cIH,'class',175,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,176,e,s,gg)){oJH.wxVkey=1
var lKH=_mz(z,'image',['mode',177,'name',1,'src',2,'style',3,'value',4],[],e,s,gg)
_(oJH,lKH)
}
oJH.wxXCkey=1
_(xCH,cIH)
}
xCH.wxXCkey=1
_(cEE,oBH)
}
else{cEE.wxVkey=2
var aLH=_n('view')
_rz(z,aLH,'class',182,e,s,gg)
var tMH=_n('text')
_rz(z,tMH,'class',183,e,s,gg)
var eNH=_oz(z,184,e,s,gg)
_(tMH,eNH)
_(aLH,tMH)
var bOH=_mz(z,'view',['bindtap',185,'class',1,'id',2],[],e,s,gg)
var oPH=_mz(z,'image',['class',188,'src',1],[],e,s,gg)
_(bOH,oPH)
var xQH=_mz(z,'image',['class',190,'src',1],[],e,s,gg)
_(bOH,xQH)
_(aLH,bOH)
_(cEE,aLH)
}
var oFE=_v()
_(hCE,oFE)
if(_oz(z,192,e,s,gg)){oFE.wxVkey=1
var oRH=_n('view')
_rz(z,oRH,'class',193,e,s,gg)
var cTH=_n('text')
_rz(z,cTH,'class',194,e,s,gg)
var hUH=_oz(z,195,e,s,gg)
_(cTH,hUH)
_(oRH,cTH)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,196,e,s,gg)){fSH.wxVkey=1
var oVH=_n('view')
_rz(z,oVH,'class',197,e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,198,e,s,gg)){cWH.wxVkey=1
var oXH=_mz(z,'image',['bindtap',199,'id',1,'mode',2,'name',3,'src',4,'style',5,'value',6],[],e,s,gg)
_(cWH,oXH)
}
cWH.wxXCkey=1
_(fSH,oVH)
}
else{fSH.wxVkey=2
var lYH=_n('view')
_rz(z,lYH,'class',206,e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,207,e,s,gg)){aZH.wxVkey=1
var t1H=_mz(z,'image',['mode',208,'name',1,'src',2,'style',3,'value',4],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
_(fSH,lYH)
}
fSH.wxXCkey=1
_(oFE,oRH)
}
else{oFE.wxVkey=2
var e2H=_n('view')
_rz(z,e2H,'class',213,e,s,gg)
var b3H=_n('text')
_rz(z,b3H,'class',214,e,s,gg)
var o4H=_oz(z,215,e,s,gg)
_(b3H,o4H)
_(e2H,b3H)
var x5H=_mz(z,'view',['bindtap',216,'class',1,'id',2],[],e,s,gg)
var o6H=_mz(z,'image',['class',219,'src',1],[],e,s,gg)
_(x5H,o6H)
var f7H=_mz(z,'image',['class',221,'src',1],[],e,s,gg)
_(x5H,f7H)
_(e2H,x5H)
_(oFE,e2H)
}
oDE.wxXCkey=1
cEE.wxXCkey=1
oFE.wxXCkey=1
_(fAE,hCE)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,223,e,s,gg)){cBE.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',224,e,s,gg)
var h9H=_mz(z,'button',['bindtap',225,'class',1,'type',2],[],e,s,gg)
var o0H=_oz(z,228,e,s,gg)
_(h9H,o0H)
_(c8H,h9H)
_(cBE,c8H)
}
cBE.wxXCkey=1
_(o0D,fAE)
}
else if(_oz(z,229,e,s,gg)){o0D.wxVkey=2
var cAI=_n('view')
var oBI=_n('view')
_rz(z,oBI,'class',230,e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'class',231,e,s,gg)
var aDI=_n('view')
_rz(z,aDI,'class',232,e,s,gg)
var tEI=_mz(z,'image',['class',233,'src',1],[],e,s,gg)
_(aDI,tEI)
var eFI=_n('view')
_rz(z,eFI,'class',235,e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',236,e,s,gg)
_(eFI,bGI)
_(aDI,eFI)
var oHI=_mz(z,'image',['class',237,'src',1],[],e,s,gg)
_(aDI,oHI)
var xII=_n('view')
_rz(z,xII,'class',239,e,s,gg)
var oJI=_n('view')
_rz(z,oJI,'class',240,e,s,gg)
_(xII,oJI)
_(aDI,xII)
var fKI=_mz(z,'image',['class',241,'src',1],[],e,s,gg)
_(aDI,fKI)
_(lCI,aDI)
var cLI=_n('view')
_rz(z,cLI,'class',243,e,s,gg)
var hMI=_n('view')
_rz(z,hMI,'class',244,e,s,gg)
var oNI=_oz(z,245,e,s,gg)
_(hMI,oNI)
_(cLI,hMI)
var cOI=_n('view')
_rz(z,cOI,'class',246,e,s,gg)
var oPI=_oz(z,247,e,s,gg)
_(cOI,oPI)
_(cLI,cOI)
var lQI=_n('view')
_rz(z,lQI,'class',248,e,s,gg)
var aRI=_oz(z,249,e,s,gg)
_(lQI,aRI)
_(cLI,lQI)
_(lCI,cLI)
_(oBI,lCI)
var tSI=_n('view')
_rz(z,tSI,'class',250,e,s,gg)
var eTI=_n('radio-group')
_rz(z,eTI,'bindchange',251,e,s,gg)
var bUI=_v()
_(eTI,bUI)
var oVI=function(oXI,xWI,fYI,gg){
var h1I=_n('label')
_rz(z,h1I,'class',254,oXI,xWI,gg)
var c3I=_n('view')
_rz(z,c3I,'class',255,oXI,xWI,gg)
var o4I=_mz(z,'image',['class',256,'src',1],[],oXI,xWI,gg)
_(c3I,o4I)
_(h1I,c3I)
var l5I=_n('view')
_rz(z,l5I,'class',258,oXI,xWI,gg)
var a6I=_oz(z,259,oXI,xWI,gg)
_(l5I,a6I)
_(h1I,l5I)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,260,oXI,xWI,gg)){o2I.wxVkey=1
var t7I=_n('view')
_rz(z,t7I,'class',261,oXI,xWI,gg)
var e8I=_n('view')
_rz(z,e8I,'class',262,oXI,xWI,gg)
var b9I=_oz(z,263,oXI,xWI,gg)
_(e8I,b9I)
_(t7I,e8I)
_(o2I,t7I)
}
else{o2I.wxVkey=2
var o0I=_n('view')
_rz(z,o0I,'class',264,oXI,xWI,gg)
var xAJ=_n('radio')
_rz(z,xAJ,'value',265,oXI,xWI,gg)
_(o0I,xAJ)
_(o2I,o0I)
}
o2I.wxXCkey=1
_(fYI,h1I)
return fYI
}
bUI.wxXCkey=2
_2z(z,252,oVI,e,s,gg,bUI,'item','index','value')
_(tSI,eTI)
_(oBI,tSI)
_(cAI,oBI)
var oBJ=_n('view')
_rz(z,oBJ,'class',266,e,s,gg)
var fCJ=_mz(z,'button',['bindtap',267,'class',1,'disabled',2,'type',3],[],e,s,gg)
var cDJ=_oz(z,271,e,s,gg)
_(fCJ,cDJ)
_(oBJ,fCJ)
_(cAI,oBJ)
_(o0D,cAI)
}
o0D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/memberWrite/memberWrite.wxml'] = [$gwx10_XC_3, './memberVerify/pages/memberWrite/memberWrite.wxml'];else __wxAppCode__['memberVerify/pages/memberWrite/memberWrite.wxml'] = $gwx10_XC_3( './memberVerify/pages/memberWrite/memberWrite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/memberWrite/memberWrite.wxss'] = setCssToHead([".",[1],"idcard-view{-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"idcard-img{margin-left:auto}\n.",[1],"filed-text{color:#333;font-size:",[0,30],"!important;font-weight:400}\n.",[1],"unit-text{margin-left:",[0,90],"}\n.",[1],"pro-first-text{color:#2ab08b}\n.",[1],"unit-first-text{color:#2ab08b;margin-left:",[0,95],"}\n.",[1],"unit-btn-area{bottom:",[0,72],";left:0;margin:0 auto;position:fixed;right:0;width:90%}\n.",[1],"front-img{height:",[0,184],";margin-top:",[0,17],";width:",[0,288],"}\n.",[1],"submit-btn{background-color:#2ab08b!important;border-radius:",[0,8],"}\n.",[1],"camera-img{height:",[0,72],";left:",[0,126],";object-fit:cover;position:absolute;top:",[0,75],";width:",[0,72],"}\n.",[1],"arrows-view{margin-left:",[0,10],";padding-top:",[0,9],"}\n.",[1],"arrows-img,.",[1],"pro-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"member-rado-value{color:#2ab08b;margin-left:",[0,20],"}\n.",[1],"role-img{height:",[0,80],";width:",[0,80],"}\n.",[1],"pro-msg-info{margin-right:",[0,56],"}\n.",[1],"green-color{color:#2ab08b}\n.",[1],"yellow-color{color:#fe9d55}\n.",[1],"member-rado-view{-webkit-flex:0 0 ",[0,120],";flex:0 0 ",[0,120],"}\n.",[1],"member-rado-name{-webkit-flex:1;flex:1}\n.",[1],"member-info-progress,.",[1],"person-info-progress{background:#fff;box-shadow:",[0,0]," ",[0,16]," ",[0,24]," ",[0,0]," rgba(126,147,175,.04);margin-top:",[0,10],";text-align:center}\n.",[1],"member-info-progress{height:",[0,160],";padding-top:",[0,40],"}\n.",[1],"person-info-progress{height:",[0,118],";padding-top:",[0,20],"}\n.",[1],"progress-text{display:-webkit-flex;display:flex;font-size:",[0,30],"}\n.",[1],"pro-text{margin-left:",[0,80],"}\n.",[1],"finish-progress{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"line-view{margin-top:",[0,21],"}\n.",[1],"line{background-color:#e3e3e3;border-right:",[0,2]," dashed #e3e3e3;height:",[0,2],";margin:0 auto;width:",[0,155],"}\n.",[1],"picker-placeholder{color:grey;font-size:",[0,30],"!important;font-weight:400;text-align:right}\n.",[1],"region-placeholder{color:grey}\n.",[1],"member-role-img{-webkit-flex:0 0 ",[0,112],";flex:0 0 ",[0,112],";margin-left:",[0,56],"}\n.",[1],"member-rado-label{-webkit-align-items:center;align-items:center;background:#fff;border:",[0,2]," solid #d2e9e7;border-radius:",[0,8],";box-shadow:",[0,0]," ",[0,4]," ",[0,16]," ",[0,0]," hsla(220,7%,73%,.1);display:-webkit-flex;display:flex;height:",[0,160],";margin:",[0,20]," auto 0;width:90%}\n.",[1],"btn-area{bottom:0;position:fixed;width:100%}\n.",[1],"red{color:red}\n.",[1],"radio wx-radio{-webkit-transform:scale(.8);transform:scale(.8)}\n.",[1],"radio{margin-right:",[0,40],"}\n.",[1],"list_img_padding{line-height:65px!important;padding:",[0,20]," 0}\n.",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"right_width,.",[1],"text_input.",[1],"right_width{width:",[0,420],"}\n.",[1],"box{background:#fff;border-radius:",[0,10],";padding:0 ",[0,20]," ",[0,110],"}\n.",[1],"box .",[1],"item{border-bottom:",[0,1]," solid #ccc;display:-webkit-flex;display:flex;line-height:",[0,100],"}\n.",[1],"box .",[1],"item:nth-last-of-type(1){border:none}\n.",[1],"box .",[1],"item wx-text{font-size:",[0,28],"}\n.",[1],"box .",[1],"item wx-input{font-size:",[0,30],";font-weight:400;text-align:right}\n.",[1],"box .",[1],"item wx-input,.",[1],"box .",[1],"item wx-picker{-webkit-flex:2.2;flex:2.2;height:",[0,100],"}\n.",[1],"box .",[1],"item .",[1],"picker{font-size:",[0,30],";height:",[0,100],";text-align:right}\n.",[1],"box .",[1],"item .",[1],"region-placeholder{-webkit-flex:2.2;flex:2.2;font-size:",[0,30],";height:",[0,100],";text-align:right}\n.",[1],"btn{background:#2ab08b;border-radius:",[0,10],";color:#fff;font-size:",[0,30],";height:",[0,90],";line-height:",[0,90],";margin:0 ",[0,30],";text-align:center}\n.",[1],"btn-sq-box wx-view{margin:",[0,100]," 0;text-align:center;width:100%}\n.",[1],"btn-sq{background:#2ab08b;color:#fff;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin:0 ",[0,25],"}\n.",[1],"imgs-wrap{border:",[0,2]," dashed #2ab08b;border-radius:",[0,8],";height:",[0,216],";position:relative;text-align:center;width:",[0,320],"}\n.",[1],"section__inner{-webkit-flex:1;flex:1;margin-left:",[0,-250],"}\n.",[1],"tab{background:#f6f6f6;color:#333;display:block;font-size:",[0,36],";margin:",[0,10],";overflow-x:scroll;text-align:center;white-space:nowrap}\n.",[1],"tab .",[1],"item{display:inline-block;margin:0 ",[0,36],"}\n.",[1],"tab .",[1],"item.",[1],"ac{color:#2ab08b;position:relative}\n.",[1],"tab .",[1],"item.",[1],"ac::after{background:#2ab08b;bottom:0;content:\x22\x22;height:",[0,4],";left:50%;margin-left:",[0,-97],";position:absolute;width:",[0,194],"}\n.",[1],"wran-box{background-color:#fae5e5;border-radius:4px;font-size:",[0,30],";height:auto;line-height:",[0,40],";margin:",[0,30],";padding:",[0,30],"}\n.",[1],"wran-title .",[1],"wran-img{height:",[0,24],";margin-right:",[0,10],";width:",[0,27],"}\n.",[1],"wran-box .",[1],"wran-text{color:#db3434}\n.",[1],"wran-list .",[1],"wran-text{font-weight:700}\n.",[1],"wran-inner,.",[1],"wran-list{display:-webkit-flex;display:flex;line-height:",[0,46],"}\n.",[1],"wran-inner{-webkit-flex-direction:column;flex-direction:column;line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"dsc-text{border:1px solid #333;border-radius:50%;display:inline-block;font-size:",[0,24],";height:",[0,24],";line-height:",[0,24],";margin:",[0,5]," ",[0,10],";text-align:center;width:",[0,38],"}\n.",[1],"picker_icon{height:",[0,12],";margin-top:",[0,30],";position:absolute;right:",[0,20],";width:",[0,18],"}\n.",[1],"text_input{border:",[0,1]," solid #ccc;border-radius:",[0,4],";color:#666;font-size:",[0,24],";height:",[0,66],";line-height:",[0,66],";padding-left:",[0,18],";position:relative;width:",[0,524],"}\nwx-radio .",[1],"wx-radio-input.",[1],"wx-radio-input-checked{background:#2ab08b!important;border-color:#2ab08b!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/memberWrite/memberWrite.wxss:1:4475)",{path:"./memberVerify/pages/memberWrite/memberWrite.wxss"});
}$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]])
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([3,'icon-small'])
Z([3,'#2AB08B'])
Z([3,'20'])
Z([3,'success'])
Z([3,'line-view'])
Z([3,'color-line'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'pro-img'])
Z([3,'../../images/process-underway.png'])
Z(z[8])
Z([3,'line'])
Z(z[16])
Z([3,'../../images/process-no-begin.png'])
Z([3,'progress-text'])
Z([3,'pro-first-text'])
Z([3,'实名认证'])
Z([3,'pro-text'])
Z([3,'角色选择'])
Z(z[25])
Z([3,'身份信息'])
Z(z[25])
Z([3,'提交成功'])
Z([[2,'=='],[[7],[3,'personMemberRoleType']],[1,'1']])
Z([3,'item'])
Z([3,'filed-text'])
Z([3,'选择等级（选填）'])
Z([3,'inputValue'])
Z([[7],[3,'personNormalInfoDisabled']])
Z([3,'fieldAthleteLevel'])
Z([[7],[3,'levelArray']])
Z([3,'label'])
Z([[7],[3,'levelIndex']])
Z([[2,'!='],[[7],[3,'levelIndex']],[1,'-1']])
Z([3,'picker'])
Z([a,[[6],[[6],[[7],[3,'levelArray']],[[7],[3,'levelIndex']]],[3,'label']]])
Z([3,'picker-placeholder'])
Z([3,'请选择等级'])
Z(z[1])
Z([3,'arrows-view'])
Z([3,'arrows-img'])
Z([3,'../../images/form-arrows.png'])
Z(z[32])
Z(z[33])
Z([3,'身高（cm）'])
Z(z[35])
Z(z[36])
Z([3,'fieldHeight'])
Z([3,'请输入身高'])
Z([3,'text'])
Z([[6],[[7],[3,'memberInfo']],[3,'height']])
Z(z[32])
Z(z[33])
Z([3,'体重（kg）'])
Z(z[35])
Z(z[36])
Z([3,'fieldWeight'])
Z([3,'请输入体重'])
Z(z[57])
Z([[6],[[7],[3,'memberInfo']],[3,'weight']])
Z(z[32])
Z(z[33])
Z([3,'打球年限'])
Z(z[35])
Z(z[36])
Z([[7],[3,'newDate']])
Z([3,'year'])
Z([3,'fieldPlayYear'])
Z([3,'date'])
Z([3,''])
Z([3,'width:100%;height:100%'])
Z([[6],[[7],[3,'memberInfo']],[3,'playYear']])
Z(z[42])
Z(z[79])
Z([3,'section__title'])
Z([a,[[6],[[7],[3,'memberInfo']],[3,'playYear']]])
Z(z[44])
Z([3,'选择打球年限'])
Z(z[1])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[32])
Z(z[33])
Z([3,'代表单位（选填）'])
Z(z[35])
Z(z[36])
Z([3,'fieldCompany'])
Z([3,'请输入代表单位'])
Z(z[57])
Z([[6],[[7],[3,'memberInfo']],[3,'company']])
Z(z[32])
Z([3,'display:block;'])
Z([3,'title-tip-view'])
Z([3,'filed-text spec-text'])
Z([3,'参赛照片'])
Z(z[1])
Z([3,'tip-text'])
Z([3,'最多支持5张图片，建议每张图片不超过5M，支持png、jpg'])
Z([3,'images_box'])
Z([[7],[3,'photoImgUrl']])
Z([3,'photoImgUrl'])
Z([3,'img-box'])
Z([3,'img'])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'deletePhotoImg'])
Z([3,'img-delete'])
Z([[7],[3,'index']])
Z([3,'del-img'])
Z([3,'../../images/delete-img.png'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'photoImgUrl']],[3,'length']],[1,5]]])
Z(z[35])
Z(z[110])
Z([3,'photo'])
Z([3,'add-img'])
Z([3,'../../images/add-img.png'])
Z(z[32])
Z(z[100])
Z(z[101])
Z(z[102])
Z([3,'资格证书'])
Z(z[1])
Z(z[105])
Z(z[106])
Z(z[107])
Z([[7],[3,'qualificationImgUrl']])
Z([3,'qualificationImgUrl'])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[1])
Z([3,'deleteQualificationImg'])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'qualificationImgUrl']],[3,'length']],[1,5]]])
Z(z[35])
Z(z[110])
Z([3,'qualification'])
Z(z[123])
Z(z[124])
Z(z[0])
Z([[2,'||'],[[2,'=='],[[7],[3,'personMemberRoleType']],[1,'2']],[[2,'=='],[[7],[3,'personMemberRoleType']],[1,'3']]])
Z(z[32])
Z(z[33])
Z([3,'选择等级'])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z([a,z[43][1]])
Z(z[44])
Z(z[45])
Z(z[1])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[32])
Z(z[33])
Z([3,'常驻地'])
Z(z[35])
Z(z[36])
Z([3,'fieldAddress'])
Z([3,'请输入常驻地'])
Z(z[57])
Z([[6],[[7],[3,'memberInfo']],[3,'address']])
Z(z[32])
Z(z[100])
Z(z[101])
Z(z[102])
Z(z[129])
Z(z[1])
Z(z[105])
Z(z[106])
Z(z[107])
Z(z[134])
Z(z[135])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[1])
Z(z[140])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[145])
Z(z[35])
Z(z[110])
Z(z[148])
Z(z[123])
Z(z[124])
Z(z[1])
Z([3,'btn-area'])
Z([3,'clickSubmitCheck'])
Z([3,'submit-btn'])
Z([3,'primary'])
Z([3,'下一步'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./memberVerify/pages/personMemberWrite/personMemberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var oFJ=_n('view')
var oHJ=_n('view')
_rz(z,oHJ,'class',0,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,1,e,s,gg)){lIJ.wxVkey=1
var tKJ=_n('view')
_rz(z,tKJ,'class',2,e,s,gg)
var eLJ=_n('view')
_rz(z,eLJ,'class',3,e,s,gg)
var bMJ=_mz(z,'icon',['class',4,'color',1,'size',2,'type',3],[],e,s,gg)
_(eLJ,bMJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',8,e,s,gg)
var xOJ=_n('view')
_rz(z,xOJ,'class',9,e,s,gg)
_(oNJ,xOJ)
_(eLJ,oNJ)
var oPJ=_mz(z,'icon',['class',10,'color',1,'size',2,'type',3],[],e,s,gg)
_(eLJ,oPJ)
var fQJ=_n('view')
_rz(z,fQJ,'class',14,e,s,gg)
var cRJ=_n('view')
_rz(z,cRJ,'class',15,e,s,gg)
_(fQJ,cRJ)
_(eLJ,fQJ)
var hSJ=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(eLJ,hSJ)
var oTJ=_n('view')
_rz(z,oTJ,'class',18,e,s,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',19,e,s,gg)
_(oTJ,cUJ)
_(eLJ,oTJ)
var oVJ=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(eLJ,oVJ)
_(tKJ,eLJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',22,e,s,gg)
var aXJ=_n('view')
_rz(z,aXJ,'class',23,e,s,gg)
var tYJ=_oz(z,24,e,s,gg)
_(aXJ,tYJ)
_(lWJ,aXJ)
var eZJ=_n('view')
_rz(z,eZJ,'class',25,e,s,gg)
var b1J=_oz(z,26,e,s,gg)
_(eZJ,b1J)
_(lWJ,eZJ)
var o2J=_n('view')
_rz(z,o2J,'class',27,e,s,gg)
var x3J=_oz(z,28,e,s,gg)
_(o2J,x3J)
_(lWJ,o2J)
var o4J=_n('view')
_rz(z,o4J,'class',29,e,s,gg)
var f5J=_oz(z,30,e,s,gg)
_(o4J,f5J)
_(lWJ,o4J)
_(tKJ,lWJ)
_(lIJ,tKJ)
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,31,e,s,gg)){aJJ.wxVkey=1
var c6J=_n('view')
var h7J=_n('view')
_rz(z,h7J,'class',32,e,s,gg)
var c9J=_n('text')
_rz(z,c9J,'class',33,e,s,gg)
var o0J=_oz(z,34,e,s,gg)
_(c9J,o0J)
_(h7J,c9J)
var lAK=_mz(z,'picker',['bindchange',35,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,41,e,s,gg)){aBK.wxVkey=1
var tCK=_n('view')
_rz(z,tCK,'class',42,e,s,gg)
var eDK=_oz(z,43,e,s,gg)
_(tCK,eDK)
_(aBK,tCK)
}
else{aBK.wxVkey=2
var bEK=_n('view')
_rz(z,bEK,'class',44,e,s,gg)
var oFK=_oz(z,45,e,s,gg)
_(bEK,oFK)
_(aBK,bEK)
}
aBK.wxXCkey=1
_(h7J,lAK)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,46,e,s,gg)){o8J.wxVkey=1
var xGK=_n('view')
_rz(z,xGK,'class',47,e,s,gg)
var oHK=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(xGK,oHK)
_(o8J,xGK)
}
o8J.wxXCkey=1
_(c6J,h7J)
var fIK=_n('view')
_rz(z,fIK,'class',50,e,s,gg)
var cJK=_n('text')
_rz(z,cJK,'class',51,e,s,gg)
var hKK=_oz(z,52,e,s,gg)
_(cJK,hKK)
_(fIK,cJK)
var oLK=_mz(z,'input',['bindchange',53,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(fIK,oLK)
_(c6J,fIK)
var cMK=_n('view')
_rz(z,cMK,'class',59,e,s,gg)
var oNK=_n('text')
_rz(z,oNK,'class',60,e,s,gg)
var lOK=_oz(z,61,e,s,gg)
_(oNK,lOK)
_(cMK,oNK)
var aPK=_mz(z,'input',['bindchange',62,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(cMK,aPK)
_(c6J,cMK)
var tQK=_n('view')
_rz(z,tQK,'class',68,e,s,gg)
var bSK=_n('text')
_rz(z,bSK,'class',69,e,s,gg)
var oTK=_oz(z,70,e,s,gg)
_(bSK,oTK)
_(tQK,bSK)
var xUK=_mz(z,'picker',['bindchange',71,'disabled',1,'end',2,'fields',3,'id',4,'mode',5,'start',6,'style',7,'value',8],[],e,s,gg)
var oVK=_n('view')
_rz(z,oVK,'class',80,e,s,gg)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,81,e,s,gg)){fWK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',82,e,s,gg)
var hYK=_oz(z,83,e,s,gg)
_(cXK,hYK)
_(fWK,cXK)
}
else{fWK.wxVkey=2
var oZK=_n('view')
_rz(z,oZK,'class',84,e,s,gg)
var c1K=_oz(z,85,e,s,gg)
_(oZK,c1K)
_(fWK,oZK)
}
fWK.wxXCkey=1
_(xUK,oVK)
_(tQK,xUK)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,86,e,s,gg)){eRK.wxVkey=1
var o2K=_n('view')
_rz(z,o2K,'class',87,e,s,gg)
var l3K=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(o2K,l3K)
_(eRK,o2K)
}
eRK.wxXCkey=1
_(c6J,tQK)
var a4K=_n('view')
_rz(z,a4K,'class',90,e,s,gg)
var t5K=_n('text')
_rz(z,t5K,'class',91,e,s,gg)
var e6K=_oz(z,92,e,s,gg)
_(t5K,e6K)
_(a4K,t5K)
var b7K=_mz(z,'input',['bindchange',93,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(a4K,b7K)
_(c6J,a4K)
var o8K=_mz(z,'view',['class',99,'style',1],[],e,s,gg)
var x9K=_n('view')
_rz(z,x9K,'class',101,e,s,gg)
var fAL=_n('text')
_rz(z,fAL,'class',102,e,s,gg)
var cBL=_oz(z,103,e,s,gg)
_(fAL,cBL)
_(x9K,fAL)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,104,e,s,gg)){o0K.wxVkey=1
var hCL=_n('text')
_rz(z,hCL,'class',105,e,s,gg)
var oDL=_oz(z,106,e,s,gg)
_(hCL,oDL)
_(o0K,hCL)
}
o0K.wxXCkey=1
_(o8K,x9K)
var cEL=_n('view')
_rz(z,cEL,'class',107,e,s,gg)
var lGL=_v()
_(cEL,lGL)
var aHL=function(eJL,tIL,bKL,gg){
var xML=_n('view')
_rz(z,xML,'class',110,eJL,tIL,gg)
var fOL=_mz(z,'image',['class',111,'src',1],[],eJL,tIL,gg)
_(xML,fOL)
var oNL=_v()
_(xML,oNL)
if(_oz(z,113,eJL,tIL,gg)){oNL.wxVkey=1
var cPL=_mz(z,'view',['bindtap',114,'class',1,'data-deindex',2],[],eJL,tIL,gg)
var hQL=_mz(z,'image',['class',117,'src',1],[],eJL,tIL,gg)
_(cPL,hQL)
_(oNL,cPL)
}
oNL.wxXCkey=1
_(bKL,xML)
return bKL
}
lGL.wxXCkey=2
_2z(z,108,aHL,e,s,gg,lGL,'item','index','photoImgUrl')
var oFL=_v()
_(cEL,oFL)
if(_oz(z,119,e,s,gg)){oFL.wxVkey=1
var oRL=_mz(z,'view',['bindtap',120,'class',1,'id',2],[],e,s,gg)
var cSL=_mz(z,'image',['class',123,'src',1],[],e,s,gg)
_(oRL,cSL)
_(oFL,oRL)
}
oFL.wxXCkey=1
_(o8K,cEL)
_(c6J,o8K)
var oTL=_mz(z,'view',['class',125,'style',1],[],e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',127,e,s,gg)
var tWL=_n('text')
_rz(z,tWL,'class',128,e,s,gg)
var eXL=_oz(z,129,e,s,gg)
_(tWL,eXL)
_(lUL,tWL)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,130,e,s,gg)){aVL.wxVkey=1
var bYL=_n('text')
_rz(z,bYL,'class',131,e,s,gg)
var oZL=_oz(z,132,e,s,gg)
_(bYL,oZL)
_(aVL,bYL)
}
aVL.wxXCkey=1
_(oTL,lUL)
var x1L=_n('view')
_rz(z,x1L,'class',133,e,s,gg)
var f3L=_v()
_(x1L,f3L)
var c4L=function(o6L,h5L,c7L,gg){
var l9L=_n('view')
_rz(z,l9L,'class',136,o6L,h5L,gg)
var tAM=_mz(z,'image',['class',137,'src',1],[],o6L,h5L,gg)
_(l9L,tAM)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,139,o6L,h5L,gg)){a0L.wxVkey=1
var eBM=_mz(z,'view',['bindtap',140,'class',1,'data-deindex',2],[],o6L,h5L,gg)
var bCM=_mz(z,'image',['class',143,'src',1],[],o6L,h5L,gg)
_(eBM,bCM)
_(a0L,eBM)
}
a0L.wxXCkey=1
_(c7L,l9L)
return c7L
}
f3L.wxXCkey=2
_2z(z,134,c4L,e,s,gg,f3L,'item','index','qualificationImgUrl')
var o2L=_v()
_(x1L,o2L)
if(_oz(z,145,e,s,gg)){o2L.wxVkey=1
var oDM=_mz(z,'view',['bindtap',146,'class',1,'id',2],[],e,s,gg)
var xEM=_mz(z,'image',['class',149,'src',1],[],e,s,gg)
_(oDM,xEM)
_(o2L,oDM)
}
o2L.wxXCkey=1
_(oTL,x1L)
_(c6J,oTL)
_(aJJ,c6J)
}
else{aJJ.wxVkey=2
var oFM=_n('view')
_rz(z,oFM,'class',151,e,s,gg)
var fGM=_v()
_(oFM,fGM)
if(_oz(z,152,e,s,gg)){fGM.wxVkey=1
var cHM=_n('view')
_rz(z,cHM,'class',153,e,s,gg)
var oJM=_n('text')
_rz(z,oJM,'class',154,e,s,gg)
var cKM=_oz(z,155,e,s,gg)
_(oJM,cKM)
_(cHM,oJM)
var oLM=_mz(z,'picker',['bindchange',156,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,162,e,s,gg)){lMM.wxVkey=1
var aNM=_n('view')
_rz(z,aNM,'class',163,e,s,gg)
var tOM=_oz(z,164,e,s,gg)
_(aNM,tOM)
_(lMM,aNM)
}
else{lMM.wxVkey=2
var ePM=_n('view')
_rz(z,ePM,'class',165,e,s,gg)
var bQM=_oz(z,166,e,s,gg)
_(ePM,bQM)
_(lMM,ePM)
}
lMM.wxXCkey=1
_(cHM,oLM)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,167,e,s,gg)){hIM.wxVkey=1
var oRM=_n('view')
_rz(z,oRM,'class',168,e,s,gg)
var xSM=_mz(z,'image',['class',169,'src',1],[],e,s,gg)
_(oRM,xSM)
_(hIM,oRM)
}
hIM.wxXCkey=1
_(fGM,cHM)
}
var oTM=_n('view')
_rz(z,oTM,'class',171,e,s,gg)
var fUM=_n('text')
_rz(z,fUM,'class',172,e,s,gg)
var cVM=_oz(z,173,e,s,gg)
_(fUM,cVM)
_(oTM,fUM)
var hWM=_mz(z,'input',['bindchange',174,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(oTM,hWM)
_(oFM,oTM)
var oXM=_mz(z,'view',['class',180,'style',1],[],e,s,gg)
var cYM=_n('view')
_rz(z,cYM,'class',182,e,s,gg)
var l1M=_n('text')
_rz(z,l1M,'class',183,e,s,gg)
var a2M=_oz(z,184,e,s,gg)
_(l1M,a2M)
_(cYM,l1M)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,185,e,s,gg)){oZM.wxVkey=1
var t3M=_n('text')
_rz(z,t3M,'class',186,e,s,gg)
var e4M=_oz(z,187,e,s,gg)
_(t3M,e4M)
_(oZM,t3M)
}
oZM.wxXCkey=1
_(oXM,cYM)
var b5M=_n('view')
_rz(z,b5M,'class',188,e,s,gg)
var x7M=_v()
_(b5M,x7M)
var o8M=function(c0M,f9M,hAN,gg){
var cCN=_n('view')
_rz(z,cCN,'class',191,c0M,f9M,gg)
var lEN=_mz(z,'image',['class',192,'src',1],[],c0M,f9M,gg)
_(cCN,lEN)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,194,c0M,f9M,gg)){oDN.wxVkey=1
var aFN=_mz(z,'view',['bindtap',195,'class',1,'data-deindex',2],[],c0M,f9M,gg)
var tGN=_mz(z,'image',['class',198,'src',1],[],c0M,f9M,gg)
_(aFN,tGN)
_(oDN,aFN)
}
oDN.wxXCkey=1
_(hAN,cCN)
return hAN
}
x7M.wxXCkey=2
_2z(z,189,o8M,e,s,gg,x7M,'item','index','qualificationImgUrl')
var o6M=_v()
_(b5M,o6M)
if(_oz(z,200,e,s,gg)){o6M.wxVkey=1
var eHN=_mz(z,'view',['bindtap',201,'class',1,'id',2],[],e,s,gg)
var bIN=_mz(z,'image',['class',204,'src',1],[],e,s,gg)
_(eHN,bIN)
_(o6M,eHN)
}
o6M.wxXCkey=1
_(oXM,b5M)
_(oFM,oXM)
fGM.wxXCkey=1
_(aJJ,oFM)
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
_(oFJ,oHJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,206,e,s,gg)){cGJ.wxVkey=1
var oJN=_n('view')
_rz(z,oJN,'class',207,e,s,gg)
var xKN=_mz(z,'button',['bindtap',208,'class',1,'type',2],[],e,s,gg)
var oLN=_oz(z,211,e,s,gg)
_(xKN,oLN)
_(oJN,xKN)
_(cGJ,oJN)
}
cGJ.wxXCkey=1
_(r,oFJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.wxml'] = [$gwx10_XC_4, './memberVerify/pages/personMemberWrite/personMemberWrite.wxml'];else __wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.wxml'] = $gwx10_XC_4( './memberVerify/pages/personMemberWrite/personMemberWrite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.wxss'] = setCssToHead(["body{background:#f4f4f4}\n.",[1],"tip-text{color:#9c9c9c;line-height:",[0,35],";margin:",[0,30]," 0 ",[0,20],"}\n.",[1],"spec-text{line-height:",[0,8],"}\n.",[1],"title-tip-view{display:inline-grid}\n.",[1],"filed-text{color:#333;font-size:",[0,30],"!important;font-weight:400}\n.",[1],"submit-btn{background-color:#2ab08b!important;border-radius:",[0,8],"}\n.",[1],"arrows-view{margin-left:",[0,10],";padding-top:",[0,7],"}\n.",[1],"arrows-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"picker-placeholder{color:grey;font-size:",[0,30],"!important;font-weight:400;text-align:right}\n.",[1],"line-view{margin-top:",[0,23],"}\n.",[1],"color-line,.",[1],"line{height:",[0,2],";margin:0 auto;width:",[0,155],"}\n.",[1],"line{background-color:#e3e3e3;border-right:",[0,2]," dashed #e3e3e3}\n.",[1],"color-line{background-color:#2ab08b;border-right:",[0,2]," dashed #2ab08b}\n.",[1],"pro-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"member-info-progress{margin:",[0,20]," 0}\n.",[1],"progress-text{display:-webkit-flex;display:flex;font-size:",[0,30],"}\n.",[1],"pro-text{margin-left:",[0,70],"}\n.",[1],"finish-progress{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"line{background-color:#a7a8a8;border-right:",[0,1]," dashed #a7a8a8;height:",[0,2],";margin:0 auto;width:",[0,150],"}\n.",[1],"member-rado-label{display:-webkit-flex;display:flex;margin-bottom:",[0,20],"}\n.",[1],"btn-area{bottom:0;position:fixed;width:100%}\n.",[1],"red{color:red}\n.",[1],"radio wx-radio{-webkit-transform:scale(.8);transform:scale(.8)}\n.",[1],"radio{margin-right:",[0,40],"}\n.",[1],"list_img_padding{line-height:65px!important;padding:",[0,20]," 0}\n.",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"right_width,.",[1],"text_input.",[1],"right_width{width:",[0,420],"}\n.",[1],"box{background:#fff;border-radius:",[0,10],";padding:0 ",[0,20]," ",[0,110],"}\n.",[1],"box .",[1],"item{border-bottom:",[0,1]," solid #ccc;display:-webkit-flex;display:flex;line-height:",[0,100],"}\n.",[1],"box .",[1],"item:nth-last-of-type(1){border:none}\n.",[1],"box .",[1],"item wx-text{font-size:",[0,28],"}\n.",[1],"box .",[1],"item wx-input{font-size:",[0,30],";font-weight:400;text-align:right}\n.",[1],"box .",[1],"item wx-input,.",[1],"box .",[1],"item wx-picker{-webkit-flex:2.2;flex:2.2;height:",[0,100],"}\n.",[1],"box .",[1],"item .",[1],"picker{font-size:",[0,30],";height:",[0,100],";text-align:right}\n.",[1],"btn{background:#2ab08b;border-radius:",[0,10],";color:#fff;font-size:",[0,30],";height:",[0,90],";line-height:",[0,90],";margin:0 ",[0,30],";text-align:center}\n.",[1],"btn-sq-box wx-view{margin:",[0,100]," 0;text-align:center;width:100%}\n.",[1],"btn-sq{background:#2ab08b;color:#fff;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin:0 ",[0,25],"}\n.",[1],"imgs-wrap{height:",[0,155],";position:relative}\n.",[1],"section__inner{-webkit-flex:1;flex:1;margin-left:",[0,-250],"}\n.",[1],"cover-img{left:0;object-fit:cover;position:absolute;top:0}\n.",[1],"cover-img,.",[1],"img-input{height:",[0,101],";width:",[0,101],"}\n.",[1],"tab{background:#f6f6f6;color:#333;display:block;font-size:",[0,36],";margin:",[0,10],";overflow-x:scroll;text-align:center;white-space:nowrap}\n.",[1],"tab .",[1],"item{display:inline-block;margin:0 ",[0,36],"}\n.",[1],"tab .",[1],"item.",[1],"ac{color:#2ab08b;position:relative}\n.",[1],"tab .",[1],"item.",[1],"ac::after{background:#2ab08b;bottom:0;content:\x22\x22;height:",[0,4],";left:50%;margin-left:",[0,-97],";position:absolute;width:",[0,194],"}\n.",[1],"wran-box{background-color:#fae5e5;border-radius:4px;font-size:",[0,30],";height:auto;line-height:",[0,40],";margin:",[0,30],";padding:",[0,30],"}\n.",[1],"wran-title .",[1],"wran-img{height:",[0,24],";margin-right:",[0,10],";width:",[0,27],"}\n.",[1],"wran-box .",[1],"wran-text{color:#db3434}\n.",[1],"wran-list .",[1],"wran-text{font-weight:700}\n.",[1],"wran-inner,.",[1],"wran-list{display:-webkit-flex;display:flex;line-height:",[0,46],"}\n.",[1],"wran-inner{-webkit-flex-direction:column;flex-direction:column;line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"dsc-text{border:1px solid #333;border-radius:50%;display:inline-block;font-size:",[0,24],";height:",[0,24],";line-height:",[0,24],";margin:",[0,5]," ",[0,10],";text-align:center;width:",[0,38],"}\n.",[1],"picker_icon{height:",[0,12],";margin-top:",[0,30],";position:absolute;right:",[0,20],";width:",[0,18],"}\n.",[1],"text_input{border:",[0,1]," solid #ccc;border-radius:",[0,4],";color:#666;font-size:",[0,24],";height:",[0,66],";line-height:",[0,66],";padding-left:",[0,18],";position:relative;width:",[0,524],"}\n.",[1],"images_box{background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:flex-start;justify-content:flex-start;width:100%}\n.",[1],"img-box{border:",[0,2]," dashed #e3e3e3;border-radius:",[0,8],";height:",[0,210],";margin-bottom:",[0,20],";margin-right:",[0,10],";position:relative;text-align:center;width:",[0,210],"}\n.",[1],"img-delete{height:",[0,50],";position:absolute;right:",[0,-16],";top:",[0,-44],";width:",[0,50],"}\n.",[1],"del-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"add-img{height:",[0,60],";margin-top:",[0,70],";width:",[0,60],"}\n.",[1],"img{height:100%;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/personMemberWrite/personMemberWrite.wxss:1:1980)",{path:"./memberVerify/pages/personMemberWrite/personMemberWrite.wxss"});
}$gwx10_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
function gz$gwx10_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'member-choose-body'])
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([[7],[3,'showCertificationFlag']])
Z([3,'icon-small'])
Z([3,'#2AB08B'])
Z([3,'20'])
Z([3,'success'])
Z(z[3])
Z([3,'line-view'])
Z([3,'line'])
Z([3,'pro-img'])
Z([3,'../../images/process-underway.png'])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'../../images/process-no-begin.png'])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[16])
Z([3,'progress-text'])
Z(z[3])
Z([3,'pro-first-text'])
Z([3,'实名认证'])
Z([[2,'?:'],[[7],[3,'showCertificationFlag']],[1,'pro-text'],[1,'person-green-color']])
Z([3,'角色选择'])
Z([3,'pro-text'])
Z([3,'身份信息'])
Z(z[27])
Z([3,'提交成功'])
Z([3,'radio-view'])
Z([3,'radioChange'])
Z([[7],[3,'personMemberRoleTypeArray']])
Z([3,'value'])
Z([3,'member-rado-label'])
Z([3,'member-role-img'])
Z([3,'role-img'])
Z([[6],[[7],[3,'item']],[3,'roleImg']])
Z([3,'member-rado-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z([3,'member-rado-view pro-msg-info'])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'1']],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'4']]],[1,'green-color'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'roleStatus']],[1,'0']],[1,'yellow-color'],[1,'black-color']]])
Z([a,[[12],[[6],[[7],[3,'status']],[3,'formatStatus']],[[5],[[6],[[7],[3,'item']],[3,'roleStatus']]]]])
Z([3,'member-rado-view'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([3,'btn-area'])
Z([3,'clickPersonMemberNext'])
Z([3,'next-step-btn'])
Z([[7],[3,'buttonClicked']])
Z([3,'primary'])
Z([3,'下一步'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_5=true;
var x=['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_5_1()
var cNN=_n('view')
_rz(z,cNN,'class',0,e,s,gg)
var hON=_n('view')
_rz(z,hON,'class',1,e,s,gg)
var oPN=_n('view')
_rz(z,oPN,'class',2,e,s,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,3,e,s,gg)){cQN.wxVkey=1
var lSN=_mz(z,'icon',['class',4,'color',1,'size',2,'type',3],[],e,s,gg)
_(cQN,lSN)
}
var oRN=_v()
_(oPN,oRN)
if(_oz(z,8,e,s,gg)){oRN.wxVkey=1
var aTN=_n('view')
_rz(z,aTN,'class',9,e,s,gg)
var tUN=_n('view')
_rz(z,tUN,'class',10,e,s,gg)
_(aTN,tUN)
_(oRN,aTN)
}
var eVN=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oPN,eVN)
var bWN=_n('view')
_rz(z,bWN,'class',13,e,s,gg)
var oXN=_n('view')
_rz(z,oXN,'class',14,e,s,gg)
_(bWN,oXN)
_(oPN,bWN)
var xYN=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(oPN,xYN)
var oZN=_n('view')
_rz(z,oZN,'class',17,e,s,gg)
var f1N=_n('view')
_rz(z,f1N,'class',18,e,s,gg)
_(oZN,f1N)
_(oPN,oZN)
var c2N=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oPN,c2N)
cQN.wxXCkey=1
oRN.wxXCkey=1
_(hON,oPN)
var h3N=_n('view')
_rz(z,h3N,'class',21,e,s,gg)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,22,e,s,gg)){o4N.wxVkey=1
var c5N=_n('view')
_rz(z,c5N,'class',23,e,s,gg)
var o6N=_oz(z,24,e,s,gg)
_(c5N,o6N)
_(o4N,c5N)
}
var l7N=_n('view')
_rz(z,l7N,'class',25,e,s,gg)
var a8N=_oz(z,26,e,s,gg)
_(l7N,a8N)
_(h3N,l7N)
var t9N=_n('view')
_rz(z,t9N,'class',27,e,s,gg)
var e0N=_oz(z,28,e,s,gg)
_(t9N,e0N)
_(h3N,t9N)
var bAO=_n('view')
_rz(z,bAO,'class',29,e,s,gg)
var oBO=_oz(z,30,e,s,gg)
_(bAO,oBO)
_(h3N,bAO)
o4N.wxXCkey=1
_(hON,h3N)
_(cNN,hON)
var xCO=_n('view')
_rz(z,xCO,'class',31,e,s,gg)
var oDO=_n('radio-group')
_rz(z,oDO,'bindchange',32,e,s,gg)
var fEO=_v()
_(oDO,fEO)
var cFO=function(oHO,hGO,cIO,gg){
var lKO=_n('label')
_rz(z,lKO,'class',35,oHO,hGO,gg)
var tMO=_n('view')
_rz(z,tMO,'class',36,oHO,hGO,gg)
var eNO=_mz(z,'image',['class',37,'src',1],[],oHO,hGO,gg)
_(tMO,eNO)
_(lKO,tMO)
var bOO=_n('view')
_rz(z,bOO,'class',39,oHO,hGO,gg)
var oPO=_oz(z,40,oHO,hGO,gg)
_(bOO,oPO)
_(lKO,bOO)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,41,oHO,hGO,gg)){aLO.wxVkey=1
var xQO=_n('view')
_rz(z,xQO,'class',42,oHO,hGO,gg)
var oRO=_n('view')
_rz(z,oRO,'class',43,oHO,hGO,gg)
var fSO=_oz(z,44,oHO,hGO,gg)
_(oRO,fSO)
_(xQO,oRO)
_(aLO,xQO)
}
else{aLO.wxVkey=2
var cTO=_n('view')
_rz(z,cTO,'class',45,oHO,hGO,gg)
var hUO=_n('radio')
_rz(z,hUO,'value',46,oHO,hGO,gg)
_(cTO,hUO)
_(aLO,cTO)
}
aLO.wxXCkey=1
_(cIO,lKO)
return cIO
}
fEO.wxXCkey=2
_2z(z,33,cFO,e,s,gg,fEO,'item','index','value')
_(xCO,oDO)
_(cNN,xCO)
var oVO=_n('view')
_rz(z,oVO,'class',47,e,s,gg)
var cWO=_mz(z,'button',['bindtap',48,'class',1,'disabled',2,'type',3],[],e,s,gg)
var oXO=_oz(z,52,e,s,gg)
_(cWO,oXO)
_(oVO,cWO)
_(cNN,oVO)
_(r,cNN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = [$gwx10_XC_5, './memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];else __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = $gwx10_XC_5( './memberVerify/pages/personRoleChoose/personRoleChoose.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxss'] = setCssToHead(["body{background:#f4f4f4}\n.",[1],"pro-first-text{margin-left:",[0,32],"}\n.",[1],"person-green-color{color:#2ab08b;margin-left:",[0,134],"}\n.",[1],"green-color{color:#2ab08b}\n.",[1],"yellow-color{color:#fe9d55}\n.",[1],"line-view{margin-top:",[0,21],"}\n.",[1],"line{background-color:#e3e3e3;border-right:",[0,2]," dashed #e3e3e3;width:",[0,155],"}\n.",[1],"pro-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"role-img{height:",[0,80],";width:",[0,80],"}\n.",[1],"member-role-img{-webkit-flex:0 0 ",[0,112],";flex:0 0 ",[0,112],";margin-left:",[0,56],"}\n.",[1],"member-rado-view{-webkit-flex:0 0 ",[0,120],";flex:0 0 ",[0,120],"}\n.",[1],"pro-msg-info{margin-right:",[0,56],"}\n.",[1],"member-rado-name{-webkit-flex:1;flex:1}\n.",[1],"member-rado-label{-webkit-align-items:center;align-items:center;background:#fff;border:",[0,2]," solid #d2e9e7;border-radius:",[0,8],";box-shadow:",[0,0]," ",[0,4]," ",[0,16]," ",[0,0]," hsla(220,7%,73%,.1);display:-webkit-flex;display:flex;height:",[0,160],";margin:",[0,20]," auto 0;width:90%}\n.",[1],"member-info-progress{background:#fff;box-shadow:",[0,0]," ",[0,16]," ",[0,24]," ",[0,0]," rgba(126,147,175,.04);height:",[0,160],";margin-top:",[0,10],";padding-top:",[0,40],";text-align:center}\n.",[1],"progress-text{display:-webkit-flex;display:flex;font-size:",[0,30],"}\n.",[1],"pro-text{margin-left:",[0,70],"}\n.",[1],"finish-progress{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"line{background-color:#a7a8a8;border-right:",[0,1]," dashed #a7a8a8;height:",[0,2],";margin:0 auto;width:",[0,150],"}\n.",[1],"btn-area{bottom:",[0,72],";left:0;margin:0 auto;position:fixed;right:0;width:90%}\n.",[1],"next-step-btn{background-color:#2ab08b!important}\nwx-radio .",[1],"wx-radio-input.",[1],"wx-radio-input-checked{background:#2ab08b!important;border-color:#2ab08b!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/personRoleChoose/personRoleChoose.wxss:1:1351)",{path:"./memberVerify/pages/personRoleChoose/personRoleChoose.wxss"});
}$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([3,'submit-check-body'])
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([3,'icon-small'])
Z([3,'#2AB08B'])
Z([3,'20'])
Z([3,'success'])
Z([3,'line-view'])
Z([3,'line'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'pro-img'])
Z([3,'../../images/process-underway.png'])
Z([3,'progress-text'])
Z([3,'pro-first-text'])
Z([3,'实名认证'])
Z([3,'pro-text'])
Z([3,'角色选择'])
Z(z[27])
Z([3,'身份信息'])
Z(z[27])
Z([3,'提交成功'])
Z([3,'finish-info'])
Z([3,'icon-box-img'])
Z(z[5])
Z([3,'50'])
Z(z[7])
Z([3,'icon-box-ctn'])
Z([3,'icon-box-title'])
Z(z[32])
Z([[2,'=='],[[7],[3,'personMemberRoleType']],[1,'3']])
Z([3,'icon-box-desc'])
Z([3,'审核将在5个工作日内完成，请耐心等待审核结果'])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[22])
Z(z[23])
Z(z[24])
Z([3,'unit-first-text'])
Z([3,'机构角色'])
Z([3,'unit-text'])
Z([3,'资料提交'])
Z(z[65])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[5])
Z(z[36])
Z(z[7])
Z(z[38])
Z(z[39])
Z(z[32])
Z(z[42])
Z(z[43])
Z([[2,'?:'],[[2,'=='],[[7],[3,'memberType']],[1,'1']],[1,'btn-area'],[1,'unit-btn-area']])
Z([3,'gotoBack'])
Z([3,'back-btn'])
Z([3,'default'])
Z([3,'返回'])
Z(z[0])
Z([3,'addPersonRole'])
Z([3,'add-role-btn'])
Z([3,'primary'])
Z([3,'添加角色'])
Z(z[44])
Z([3,'addUnitRole'])
Z(z[86])
Z(z[87])
Z([3,'添加机构角色'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./memberVerify/pages/submitCheck/submitCheck.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var aZO=_n('view')
var t1O=_v()
_(aZO,t1O)
if(_oz(z,0,e,s,gg)){t1O.wxVkey=1
var e2O=_n('view')
_rz(z,e2O,'class',1,e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',2,e,s,gg)
var o4O=_n('view')
_rz(z,o4O,'class',3,e,s,gg)
var x5O=_mz(z,'icon',['class',4,'color',1,'size',2,'type',3],[],e,s,gg)
_(o4O,x5O)
var o6O=_n('view')
_rz(z,o6O,'class',8,e,s,gg)
var f7O=_n('view')
_rz(z,f7O,'class',9,e,s,gg)
_(o6O,f7O)
_(o4O,o6O)
var c8O=_mz(z,'icon',['class',10,'color',1,'size',2,'type',3],[],e,s,gg)
_(o4O,c8O)
var h9O=_n('view')
_rz(z,h9O,'class',14,e,s,gg)
var o0O=_n('view')
_rz(z,o0O,'class',15,e,s,gg)
_(h9O,o0O)
_(o4O,h9O)
var cAP=_mz(z,'icon',['class',16,'color',1,'size',2,'type',3],[],e,s,gg)
_(o4O,cAP)
var oBP=_n('view')
_rz(z,oBP,'class',20,e,s,gg)
var lCP=_n('view')
_rz(z,lCP,'class',21,e,s,gg)
_(oBP,lCP)
_(o4O,oBP)
var aDP=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(o4O,aDP)
_(b3O,o4O)
var tEP=_n('view')
_rz(z,tEP,'class',24,e,s,gg)
var eFP=_n('view')
_rz(z,eFP,'class',25,e,s,gg)
var bGP=_oz(z,26,e,s,gg)
_(eFP,bGP)
_(tEP,eFP)
var oHP=_n('view')
_rz(z,oHP,'class',27,e,s,gg)
var xIP=_oz(z,28,e,s,gg)
_(oHP,xIP)
_(tEP,oHP)
var oJP=_n('view')
_rz(z,oJP,'class',29,e,s,gg)
var fKP=_oz(z,30,e,s,gg)
_(oJP,fKP)
_(tEP,oJP)
var cLP=_n('view')
_rz(z,cLP,'class',31,e,s,gg)
var hMP=_oz(z,32,e,s,gg)
_(cLP,hMP)
_(tEP,cLP)
_(b3O,tEP)
_(e2O,b3O)
var oNP=_n('view')
_rz(z,oNP,'class',33,e,s,gg)
var cOP=_mz(z,'icon',['class',34,'color',1,'size',2,'type',3],[],e,s,gg)
_(oNP,cOP)
var oPP=_n('view')
_rz(z,oPP,'class',38,e,s,gg)
var aRP=_n('view')
_rz(z,aRP,'class',39,e,s,gg)
var tSP=_oz(z,40,e,s,gg)
_(aRP,tSP)
_(oPP,aRP)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,41,e,s,gg)){lQP.wxVkey=1
var eTP=_n('view')
_rz(z,eTP,'class',42,e,s,gg)
var bUP=_oz(z,43,e,s,gg)
_(eTP,bUP)
_(lQP,eTP)
}
lQP.wxXCkey=1
_(oNP,oPP)
_(e2O,oNP)
_(t1O,e2O)
}
else if(_oz(z,44,e,s,gg)){t1O.wxVkey=2
var oVP=_n('view')
_rz(z,oVP,'class',45,e,s,gg)
var xWP=_n('view')
_rz(z,xWP,'class',46,e,s,gg)
var oXP=_n('view')
_rz(z,oXP,'class',47,e,s,gg)
var fYP=_mz(z,'icon',['class',48,'color',1,'size',2,'type',3],[],e,s,gg)
_(oXP,fYP)
var cZP=_n('view')
_rz(z,cZP,'class',52,e,s,gg)
var h1P=_n('view')
_rz(z,h1P,'class',53,e,s,gg)
_(cZP,h1P)
_(oXP,cZP)
var o2P=_mz(z,'icon',['class',54,'color',1,'size',2,'type',3],[],e,s,gg)
_(oXP,o2P)
var c3P=_n('view')
_rz(z,c3P,'class',58,e,s,gg)
var o4P=_n('view')
_rz(z,o4P,'class',59,e,s,gg)
_(c3P,o4P)
_(oXP,c3P)
var l5P=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(oXP,l5P)
_(xWP,oXP)
var a6P=_n('view')
_rz(z,a6P,'class',62,e,s,gg)
var t7P=_n('view')
_rz(z,t7P,'class',63,e,s,gg)
var e8P=_oz(z,64,e,s,gg)
_(t7P,e8P)
_(a6P,t7P)
var b9P=_n('view')
_rz(z,b9P,'class',65,e,s,gg)
var o0P=_oz(z,66,e,s,gg)
_(b9P,o0P)
_(a6P,b9P)
var xAQ=_n('view')
_rz(z,xAQ,'class',67,e,s,gg)
var oBQ=_oz(z,68,e,s,gg)
_(xAQ,oBQ)
_(a6P,xAQ)
_(xWP,a6P)
_(oVP,xWP)
var fCQ=_n('view')
_rz(z,fCQ,'class',69,e,s,gg)
var cDQ=_mz(z,'icon',['class',70,'color',1,'size',2,'type',3],[],e,s,gg)
_(fCQ,cDQ)
var hEQ=_n('view')
_rz(z,hEQ,'class',74,e,s,gg)
var oFQ=_n('view')
_rz(z,oFQ,'class',75,e,s,gg)
var cGQ=_oz(z,76,e,s,gg)
_(oFQ,cGQ)
_(hEQ,oFQ)
var oHQ=_n('view')
_rz(z,oHQ,'class',77,e,s,gg)
var lIQ=_oz(z,78,e,s,gg)
_(oHQ,lIQ)
_(hEQ,oHQ)
_(fCQ,hEQ)
_(oVP,fCQ)
_(t1O,oVP)
}
var aJQ=_n('view')
_rz(z,aJQ,'class',79,e,s,gg)
var eLQ=_mz(z,'button',['plain',-1,'bindtap',80,'class',1,'type',2],[],e,s,gg)
var bMQ=_oz(z,83,e,s,gg)
_(eLQ,bMQ)
_(aJQ,eLQ)
var tKQ=_v()
_(aJQ,tKQ)
if(_oz(z,84,e,s,gg)){tKQ.wxVkey=1
var oNQ=_mz(z,'button',['bindtap',85,'class',1,'type',2],[],e,s,gg)
var xOQ=_oz(z,88,e,s,gg)
_(oNQ,xOQ)
_(tKQ,oNQ)
}
else if(_oz(z,89,e,s,gg)){tKQ.wxVkey=2
var oPQ=_mz(z,'button',['bindtap',90,'class',1,'type',2],[],e,s,gg)
var fQQ=_oz(z,93,e,s,gg)
_(oPQ,fQQ)
_(tKQ,oPQ)
}
tKQ.wxXCkey=1
_(aZO,aJQ)
t1O.wxXCkey=1
_(r,aZO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/submitCheck/submitCheck.wxml'] = [$gwx10_XC_6, './memberVerify/pages/submitCheck/submitCheck.wxml'];else __wxAppCode__['memberVerify/pages/submitCheck/submitCheck.wxml'] = $gwx10_XC_6( './memberVerify/pages/submitCheck/submitCheck.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/submitCheck/submitCheck.wxss'] = setCssToHead([".",[1],"member-info-progress{background:#fff;box-shadow:",[0,0]," ",[0,16]," ",[0,24]," ",[0,0]," rgba(126,147,175,.04);height:",[0,160],";margin-top:",[0,10],";padding-top:",[0,40],";text-align:center}\n.",[1],"progress-text{display:-webkit-flex;display:flex;font-size:",[0,30],"}\n.",[1],"pro-first-text{margin-left:",[0,22],"}\n.",[1],"unit-first-text{margin-left:",[0,118],"}\n.",[1],"unit-text{margin-left:",[0,92],"}\n.",[1],"pro-text{margin-left:",[0,80],"}\n.",[1],"unit-btn-area{width:96%}\n.",[1],"btn-area{width:90%}\n.",[1],"btn-area,.",[1],"unit-btn-area{bottom:",[0,72],";display:-webkit-flex;display:flex;left:0;margin:0 auto;position:fixed;right:0}\n.",[1],"add-role-btn,.",[1],"back-btn{width:45%}\n.",[1],"back-btn{border:",[0,1]," solid #2ab08b!important;color:#2ab08b!important}\n.",[1],"icon-box-ctn,.",[1],"icon-box-desc,.",[1],"icon-box-title{margin-top:",[0,20],"}\n.",[1],"icon-box-desc{color:#888d9b;font-size:",[0,26],"}\n.",[1],"line{background-color:#2ab08b;border-right:",[0,2]," dashed #2ab08b;height:",[0,2],";margin:0 auto;width:",[0,155],"}\n.",[1],"line-view{margin-top:",[0,21],"}\n.",[1],"finish-progress{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"pro-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"finish-info{margin-top:",[0,140],";text-align:center}\n.",[1],"add-role-btn{background-color:#2ab08b!important;border-radius:",[0,8],"}\n",],undefined,{path:"./memberVerify/pages/submitCheck/submitCheck.wxss"});
}$gwx10_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
function gz$gwx10_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]])
Z([3,'person-info-progress'])
Z([3,'finish-progress'])
Z([3,'icon-small'])
Z([3,'#2AB08B'])
Z([3,'20'])
Z([3,'success'])
Z([3,'line-view'])
Z([3,'color-line'])
Z([3,'pro-img'])
Z([3,'../../images/process-underway.png'])
Z(z[8])
Z([3,'line'])
Z(z[10])
Z([3,'../../images/process-no-begin.png'])
Z([3,'progress-text'])
Z([3,'pro-first-text'])
Z([3,'机构角色'])
Z([3,'pro-text'])
Z([3,'资料提交'])
Z(z[19])
Z([3,'提交成功'])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'1']])
Z([3,'item'])
Z([3,'filed-text'])
Z([3,'协会名称'])
Z([3,'inputValue'])
Z([[7],[3,'unitInfoDisabled']])
Z([3,'fieldName'])
Z([3,'请输入协会名称'])
Z([3,'text'])
Z([[6],[[7],[3,'memberInfo']],[3,'name']])
Z(z[24])
Z(z[25])
Z([3,'协会类型'])
Z(z[27])
Z(z[28])
Z([3,'fieldAssociationLevel'])
Z([[7],[3,'associationLevelArray']])
Z([3,'label'])
Z([[7],[3,'associationLevelIndex']])
Z([[2,'!='],[[7],[3,'associationLevelIndex']],[1,'-1']])
Z([3,'picker'])
Z([a,[[6],[[6],[[7],[3,'associationLevelArray']],[[7],[3,'associationLevelIndex']]],[3,'label']]])
Z([3,'picker-placeholder'])
Z([3,'请选择协会类型'])
Z(z[1])
Z([3,'arrows-view'])
Z([3,'arrows-img'])
Z([3,'../../images/form-arrows.png'])
Z(z[24])
Z(z[25])
Z([3,'所属协会'])
Z(z[27])
Z(z[28])
Z([3,'fieldSsuperiorAssociation'])
Z([[7],[3,'superiorAssociationArray']])
Z([3,'name'])
Z([[7],[3,'superiorAssociationIndex']])
Z([[2,'!='],[[7],[3,'superiorAssociationIndex']],[1,'-1']])
Z(z[43])
Z([a,[[6],[[6],[[7],[3,'superiorAssociationArray']],[[7],[3,'superiorAssociationIndex']]],[3,'name']]])
Z(z[45])
Z([3,'请选择所属协会'])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[24])
Z(z[25])
Z([3,'法人姓名'])
Z(z[27])
Z(z[28])
Z([3,'fieldCorporation'])
Z([3,'请输入法人姓名'])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'corporation']])
Z(z[24])
Z(z[25])
Z([3,'法人性别'])
Z(z[27])
Z(z[28])
Z([3,'fieldCorporationSex'])
Z([[7],[3,'sexArray']])
Z(z[40])
Z([[7],[3,'sexIndex']])
Z([[2,'!='],[[7],[3,'sexIndex']],[1,'-1']])
Z(z[43])
Z([a,[[6],[[6],[[7],[3,'sexArray']],[[7],[3,'sexIndex']]],[3,'label']]])
Z(z[45])
Z([3,'请选择性别'])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[24])
Z(z[25])
Z([3,'法人身份证（选填）'])
Z(z[27])
Z(z[28])
Z([3,'fieldCorporationCardNo'])
Z([3,'18'])
Z([3,'请输入法人身份证'])
Z([3,'number'])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationCardNo']])
Z(z[24])
Z(z[25])
Z([3,'手机号'])
Z(z[27])
Z(z[28])
Z([3,'fieldCorporationPhone'])
Z([3,'11'])
Z([3,'请输入手机号'])
Z(z[104])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationPhone']])
Z(z[24])
Z(z[25])
Z([3,'邮箱（选填）'])
Z(z[27])
Z(z[28])
Z([3,'fieldCorporationEmail'])
Z([3,'请输入邮箱'])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationEmail']])
Z(z[24])
Z(z[25])
Z([3,'所属地区'])
Z(z[27])
Z(z[28])
Z([3,'fieldRegion'])
Z([3,'region'])
Z([[7],[3,'region']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'region']],[1,0]],[1,'省']],[1,'region-placeholder'],[1,'picker']])
Z([a,[[6],[[7],[3,'region']],[1,0]],[3,' - '],[[6],[[7],[3,'region']],[1,1]],[3,' - '],[[6],[[7],[3,'region']],[1,2]]])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[24])
Z(z[25])
Z([3,'详细地址（选填）'])
Z(z[27])
Z(z[28])
Z([3,'fieldAddress'])
Z([3,'请输入详细地址'])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'address']])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationCardFront']])
Z([3,'item list_img_padding idcard-view'])
Z(z[25])
Z([3,'法人身份证正面（选填）'])
Z(z[1])
Z([3,'imgs-wrap right_width idcard-img'])
Z(z[148])
Z(z[27])
Z([3,'corporationCardFront'])
Z([3,'scaleToFill'])
Z([3,'images'])
Z(z[148])
Z([3,'border:none;height:100%;width:100%;'])
Z(z[148])
Z(z[153])
Z(z[148])
Z(z[157])
Z(z[158])
Z(z[148])
Z(z[160])
Z(z[148])
Z(z[149])
Z(z[25])
Z(z[151])
Z(z[27])
Z(z[153])
Z(z[156])
Z([3,'front-img'])
Z([3,'../../images/idcard-front.png'])
Z([3,'camera-img'])
Z([3,'../../images/camera.png'])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationCardBack']])
Z(z[149])
Z(z[25])
Z([3,'法人身份证背面（选填）'])
Z(z[1])
Z(z[153])
Z(z[179])
Z(z[27])
Z([3,'corporationCardBack'])
Z(z[157])
Z(z[158])
Z(z[179])
Z(z[160])
Z(z[179])
Z(z[153])
Z(z[179])
Z(z[157])
Z(z[158])
Z(z[179])
Z(z[160])
Z(z[179])
Z(z[149])
Z(z[25])
Z(z[182])
Z(z[27])
Z(z[153])
Z(z[187])
Z(z[175])
Z(z[176])
Z(z[177])
Z(z[178])
Z(z[24])
Z(z[25])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'3']],[1,'企业'],[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'学校'],[1,'机构']]],[3,'名称']])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,[3,'请输入'],[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'3']],[1,'企业'],[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'学校'],[1,'机构']]],[3,'名称']])
Z(z[31])
Z(z[32])
Z(z[24])
Z(z[25])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'负责人'],[1,'法人']]])
Z(z[27])
Z(z[28])
Z([3,'fieldDirector'])
Z([a,z[216][1],[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'负责人'],[1,'法人']]])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'director']])
Z(z[24])
Z(z[25])
Z([3,'电话'])
Z(z[27])
Z(z[28])
Z([3,'fieldPhone'])
Z([3,'请输入电话'])
Z([[6],[[7],[3,'memberInfo']],[3,'phone']])
Z(z[24])
Z(z[25])
Z([3,'邮编'])
Z(z[27])
Z(z[28])
Z([3,'fieldPostcode'])
Z([3,'请输入邮编'])
Z([[6],[[7],[3,'memberInfo']],[3,'postcode']])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'3']])
Z(z[24])
Z(z[25])
Z([3,'企业性质'])
Z(z[27])
Z(z[28])
Z([3,'fieldEnterpriseType'])
Z([3,'请输入企业性质'])
Z([[6],[[7],[3,'memberInfo']],[3,'enterpriseType']])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']])
Z(z[24])
Z(z[25])
Z([3,'学校属性'])
Z(z[27])
Z(z[28])
Z([3,'fieldSchoolAttribute'])
Z([[7],[3,'schoolAttributeArray']])
Z(z[40])
Z([[7],[3,'schoolAttributeIndex']])
Z([[2,'!='],[[7],[3,'schoolAttributeIndex']],[1,'-1']])
Z(z[43])
Z([a,[[6],[[6],[[7],[3,'schoolAttributeArray']],[[7],[3,'schoolAttributeIndex']]],[3,'label']]])
Z(z[45])
Z([3,'请选择学校属性'])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[253])
Z(z[24])
Z(z[25])
Z([3,'学校层次'])
Z(z[27])
Z(z[28])
Z([3,'fieldSchoolType'])
Z([[7],[3,'schoolTypeArray']])
Z(z[40])
Z([[7],[3,'schoolTypeIndex']])
Z([[2,'!='],[[7],[3,'schoolTypeIndex']],[1,'-1']])
Z(z[43])
Z([a,[[6],[[6],[[7],[3,'schoolTypeArray']],[[7],[3,'schoolTypeIndex']]],[3,'label']]])
Z(z[45])
Z([3,'请选择学校层次'])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[24])
Z(z[25])
Z(z[127])
Z(z[27])
Z(z[28])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z([a,z[134][1],z[134][2],z[134][3],z[134][2],z[134][5]])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[24])
Z(z[25])
Z([3,'详细地址'])
Z(z[27])
Z(z[28])
Z(z[144])
Z(z[145])
Z(z[31])
Z(z[147])
Z(z[253])
Z(z[24])
Z(z[25])
Z([3,'学校人数'])
Z(z[27])
Z(z[28])
Z([3,'fieldSchoolNumber'])
Z([3,'请输入学校人数'])
Z([[6],[[7],[3,'memberInfo']],[3,'schoolNumber']])
Z([[2,'||'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'2']],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'5']]])
Z(z[24])
Z(z[25])
Z([3,'机构概述'])
Z(z[27])
Z(z[28])
Z([3,'fieldSynopsis'])
Z([3,'请输入机构概述'])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'synopsis']])
Z(z[244])
Z(z[24])
Z(z[25])
Z([3,'企业概况'])
Z(z[27])
Z(z[28])
Z([3,'fieldIntro'])
Z([3,'请输入企业概况'])
Z(z[31])
Z([[6],[[7],[3,'memberInfo']],[3,'intro']])
Z(z[24])
Z([3,'display:block;'])
Z([3,'title-tip-view'])
Z([3,'filed-text spec-text'])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'盖章证明（选填）'],[1,'营业执照']]])
Z(z[1])
Z([3,'tip-text'])
Z([3,'最多支持5张图片，建议每张图片不超过5M，支持png、jpg'])
Z([3,'images_box'])
Z([[7],[3,'qualificationImgUrl']])
Z([3,'qualificationImgUrl'])
Z([3,'img-box'])
Z([3,'img'])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'deleteQualificationImg'])
Z([3,'img-delete'])
Z([[7],[3,'index']])
Z([3,'del-img'])
Z([3,'../../images/delete-img.png'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'qualificationImgUrl']],[3,'length']],[1,5]]])
Z(z[27])
Z(z[354])
Z([3,'qualification'])
Z([3,'add-img'])
Z([3,'../../images/add-img.png'])
Z(z[24])
Z(z[344])
Z(z[345])
Z(z[346])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']],[1,'其他材料（选填）'],[1,'法人身份证']]])
Z(z[1])
Z(z[349])
Z(z[350])
Z(z[351])
Z([[7],[3,'otherFilesImgUrl']])
Z([3,'otherFilesImgUrl'])
Z(z[354])
Z(z[355])
Z(z[356])
Z(z[1])
Z([3,'deleteOotherFilesImg'])
Z(z[359])
Z(z[360])
Z(z[361])
Z(z[362])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'otherFilesImgUrl']],[3,'length']],[1,5]]])
Z(z[27])
Z(z[354])
Z([3,'otherFiles'])
Z(z[367])
Z(z[368])
Z(z[1])
Z([3,'btn-area'])
Z([3,'clickSubmitCheck'])
Z([3,'submit-btn'])
Z([3,'primary'])
Z([3,'下一步'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_7=true;
var x=['./memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_7_1()
var hSQ=_n('view')
var cUQ=_n('view')
_rz(z,cUQ,'class',0,e,s,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,1,e,s,gg)){oVQ.wxVkey=1
var aXQ=_n('view')
_rz(z,aXQ,'class',2,e,s,gg)
var tYQ=_n('view')
_rz(z,tYQ,'class',3,e,s,gg)
var eZQ=_mz(z,'icon',['class',4,'color',1,'size',2,'type',3],[],e,s,gg)
_(tYQ,eZQ)
var b1Q=_n('view')
_rz(z,b1Q,'class',8,e,s,gg)
var o2Q=_n('view')
_rz(z,o2Q,'class',9,e,s,gg)
_(b1Q,o2Q)
_(tYQ,b1Q)
var x3Q=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(tYQ,x3Q)
var o4Q=_n('view')
_rz(z,o4Q,'class',12,e,s,gg)
var f5Q=_n('view')
_rz(z,f5Q,'class',13,e,s,gg)
_(o4Q,f5Q)
_(tYQ,o4Q)
var c6Q=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(tYQ,c6Q)
_(aXQ,tYQ)
var h7Q=_n('view')
_rz(z,h7Q,'class',16,e,s,gg)
var o8Q=_n('view')
_rz(z,o8Q,'class',17,e,s,gg)
var c9Q=_oz(z,18,e,s,gg)
_(o8Q,c9Q)
_(h7Q,o8Q)
var o0Q=_n('view')
_rz(z,o0Q,'class',19,e,s,gg)
var lAR=_oz(z,20,e,s,gg)
_(o0Q,lAR)
_(h7Q,o0Q)
var aBR=_n('view')
_rz(z,aBR,'class',21,e,s,gg)
var tCR=_oz(z,22,e,s,gg)
_(aBR,tCR)
_(h7Q,aBR)
_(aXQ,h7Q)
_(oVQ,aXQ)
}
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,23,e,s,gg)){lWQ.wxVkey=1
var eDR=_n('view')
var xGR=_n('view')
_rz(z,xGR,'class',24,e,s,gg)
var oHR=_n('text')
_rz(z,oHR,'class',25,e,s,gg)
var fIR=_oz(z,26,e,s,gg)
_(oHR,fIR)
_(xGR,oHR)
var cJR=_mz(z,'input',['bindchange',27,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(xGR,cJR)
_(eDR,xGR)
var hKR=_n('view')
_rz(z,hKR,'class',33,e,s,gg)
var cMR=_n('text')
_rz(z,cMR,'class',34,e,s,gg)
var oNR=_oz(z,35,e,s,gg)
_(cMR,oNR)
_(hKR,cMR)
var lOR=_mz(z,'picker',['bindchange',36,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,42,e,s,gg)){aPR.wxVkey=1
var tQR=_n('view')
_rz(z,tQR,'class',43,e,s,gg)
var eRR=_oz(z,44,e,s,gg)
_(tQR,eRR)
_(aPR,tQR)
}
else{aPR.wxVkey=2
var bSR=_n('view')
_rz(z,bSR,'class',45,e,s,gg)
var oTR=_oz(z,46,e,s,gg)
_(bSR,oTR)
_(aPR,bSR)
}
aPR.wxXCkey=1
_(hKR,lOR)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,47,e,s,gg)){oLR.wxVkey=1
var xUR=_n('view')
_rz(z,xUR,'class',48,e,s,gg)
var oVR=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(xUR,oVR)
_(oLR,xUR)
}
oLR.wxXCkey=1
_(eDR,hKR)
var fWR=_n('view')
_rz(z,fWR,'class',51,e,s,gg)
var hYR=_n('text')
_rz(z,hYR,'class',52,e,s,gg)
var oZR=_oz(z,53,e,s,gg)
_(hYR,oZR)
_(fWR,hYR)
var c1R=_mz(z,'picker',['bindchange',54,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,60,e,s,gg)){o2R.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',61,e,s,gg)
var a4R=_oz(z,62,e,s,gg)
_(l3R,a4R)
_(o2R,l3R)
}
else{o2R.wxVkey=2
var t5R=_n('view')
_rz(z,t5R,'class',63,e,s,gg)
var e6R=_oz(z,64,e,s,gg)
_(t5R,e6R)
_(o2R,t5R)
}
o2R.wxXCkey=1
_(fWR,c1R)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,65,e,s,gg)){cXR.wxVkey=1
var b7R=_n('view')
_rz(z,b7R,'class',66,e,s,gg)
var o8R=_mz(z,'image',['class',67,'src',1],[],e,s,gg)
_(b7R,o8R)
_(cXR,b7R)
}
cXR.wxXCkey=1
_(eDR,fWR)
var x9R=_n('view')
_rz(z,x9R,'class',69,e,s,gg)
var o0R=_n('text')
_rz(z,o0R,'class',70,e,s,gg)
var fAS=_oz(z,71,e,s,gg)
_(o0R,fAS)
_(x9R,o0R)
var cBS=_mz(z,'input',['bindchange',72,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(x9R,cBS)
_(eDR,x9R)
var hCS=_n('view')
_rz(z,hCS,'class',78,e,s,gg)
var cES=_n('text')
_rz(z,cES,'class',79,e,s,gg)
var oFS=_oz(z,80,e,s,gg)
_(cES,oFS)
_(hCS,cES)
var lGS=_mz(z,'picker',['bindchange',81,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,87,e,s,gg)){aHS.wxVkey=1
var tIS=_n('view')
_rz(z,tIS,'class',88,e,s,gg)
var eJS=_oz(z,89,e,s,gg)
_(tIS,eJS)
_(aHS,tIS)
}
else{aHS.wxVkey=2
var bKS=_n('view')
_rz(z,bKS,'class',90,e,s,gg)
var oLS=_oz(z,91,e,s,gg)
_(bKS,oLS)
_(aHS,bKS)
}
aHS.wxXCkey=1
_(hCS,lGS)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,92,e,s,gg)){oDS.wxVkey=1
var xMS=_n('view')
_rz(z,xMS,'class',93,e,s,gg)
var oNS=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
_(xMS,oNS)
_(oDS,xMS)
}
oDS.wxXCkey=1
_(eDR,hCS)
var fOS=_n('view')
_rz(z,fOS,'class',96,e,s,gg)
var cPS=_n('text')
_rz(z,cPS,'class',97,e,s,gg)
var hQS=_oz(z,98,e,s,gg)
_(cPS,hQS)
_(fOS,cPS)
var oRS=_mz(z,'input',['bindinput',99,'disabled',1,'id',2,'maxlength',3,'placeholder',4,'type',5,'value',6],[],e,s,gg)
_(fOS,oRS)
_(eDR,fOS)
var cSS=_n('view')
_rz(z,cSS,'class',106,e,s,gg)
var oTS=_n('text')
_rz(z,oTS,'class',107,e,s,gg)
var lUS=_oz(z,108,e,s,gg)
_(oTS,lUS)
_(cSS,oTS)
var aVS=_mz(z,'input',['bindinput',109,'disabled',1,'id',2,'maxlength',3,'placeholder',4,'type',5,'value',6],[],e,s,gg)
_(cSS,aVS)
_(eDR,cSS)
var tWS=_n('view')
_rz(z,tWS,'class',116,e,s,gg)
var eXS=_n('text')
_rz(z,eXS,'class',117,e,s,gg)
var bYS=_oz(z,118,e,s,gg)
_(eXS,bYS)
_(tWS,eXS)
var oZS=_mz(z,'input',['bindinput',119,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(tWS,oZS)
_(eDR,tWS)
var x1S=_n('view')
_rz(z,x1S,'class',125,e,s,gg)
var f3S=_n('text')
_rz(z,f3S,'class',126,e,s,gg)
var c4S=_oz(z,127,e,s,gg)
_(f3S,c4S)
_(x1S,f3S)
var h5S=_mz(z,'picker',['bindchange',128,'disabled',1,'id',2,'mode',3,'value',4],[],e,s,gg)
var o6S=_n('view')
_rz(z,o6S,'class',133,e,s,gg)
var c7S=_oz(z,134,e,s,gg)
_(o6S,c7S)
_(h5S,o6S)
_(x1S,h5S)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,135,e,s,gg)){o2S.wxVkey=1
var o8S=_n('view')
_rz(z,o8S,'class',136,e,s,gg)
var l9S=_mz(z,'image',['class',137,'src',1],[],e,s,gg)
_(o8S,l9S)
_(o2S,o8S)
}
o2S.wxXCkey=1
_(eDR,x1S)
var a0S=_n('view')
_rz(z,a0S,'class',139,e,s,gg)
var tAT=_n('text')
_rz(z,tAT,'class',140,e,s,gg)
var eBT=_oz(z,141,e,s,gg)
_(tAT,eBT)
_(a0S,tAT)
var bCT=_mz(z,'input',['bindchange',142,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(a0S,bCT)
_(eDR,a0S)
var bER=_v()
_(eDR,bER)
if(_oz(z,148,e,s,gg)){bER.wxVkey=1
var oDT=_n('view')
_rz(z,oDT,'class',149,e,s,gg)
var oFT=_n('text')
_rz(z,oFT,'class',150,e,s,gg)
var fGT=_oz(z,151,e,s,gg)
_(oFT,fGT)
_(oDT,oFT)
var xET=_v()
_(oDT,xET)
if(_oz(z,152,e,s,gg)){xET.wxVkey=1
var cHT=_n('view')
_rz(z,cHT,'class',153,e,s,gg)
var hIT=_v()
_(cHT,hIT)
if(_oz(z,154,e,s,gg)){hIT.wxVkey=1
var oJT=_mz(z,'image',['bindtap',155,'id',1,'mode',2,'name',3,'src',4,'style',5,'value',6],[],e,s,gg)
_(hIT,oJT)
}
hIT.wxXCkey=1
_(xET,cHT)
}
else{xET.wxVkey=2
var cKT=_n('view')
_rz(z,cKT,'class',162,e,s,gg)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,163,e,s,gg)){oLT.wxVkey=1
var lMT=_mz(z,'image',['mode',164,'name',1,'src',2,'style',3,'value',4],[],e,s,gg)
_(oLT,lMT)
}
oLT.wxXCkey=1
_(xET,cKT)
}
xET.wxXCkey=1
_(bER,oDT)
}
else{bER.wxVkey=2
var aNT=_n('view')
_rz(z,aNT,'class',169,e,s,gg)
var tOT=_n('text')
_rz(z,tOT,'class',170,e,s,gg)
var ePT=_oz(z,171,e,s,gg)
_(tOT,ePT)
_(aNT,tOT)
var bQT=_mz(z,'view',['bindtap',172,'class',1,'id',2],[],e,s,gg)
var oRT=_mz(z,'image',['class',175,'src',1],[],e,s,gg)
_(bQT,oRT)
var xST=_mz(z,'image',['class',177,'src',1],[],e,s,gg)
_(bQT,xST)
_(aNT,bQT)
_(bER,aNT)
}
var oFR=_v()
_(eDR,oFR)
if(_oz(z,179,e,s,gg)){oFR.wxVkey=1
var oTT=_n('view')
_rz(z,oTT,'class',180,e,s,gg)
var cVT=_n('text')
_rz(z,cVT,'class',181,e,s,gg)
var hWT=_oz(z,182,e,s,gg)
_(cVT,hWT)
_(oTT,cVT)
var fUT=_v()
_(oTT,fUT)
if(_oz(z,183,e,s,gg)){fUT.wxVkey=1
var oXT=_n('view')
_rz(z,oXT,'class',184,e,s,gg)
var cYT=_v()
_(oXT,cYT)
if(_oz(z,185,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'image',['bindtap',186,'id',1,'mode',2,'name',3,'src',4,'style',5,'value',6],[],e,s,gg)
_(cYT,oZT)
}
cYT.wxXCkey=1
_(fUT,oXT)
}
else{fUT.wxVkey=2
var l1T=_n('view')
_rz(z,l1T,'class',193,e,s,gg)
var a2T=_v()
_(l1T,a2T)
if(_oz(z,194,e,s,gg)){a2T.wxVkey=1
var t3T=_mz(z,'image',['mode',195,'name',1,'src',2,'style',3,'value',4],[],e,s,gg)
_(a2T,t3T)
}
a2T.wxXCkey=1
_(fUT,l1T)
}
fUT.wxXCkey=1
_(oFR,oTT)
}
else{oFR.wxVkey=2
var e4T=_n('view')
_rz(z,e4T,'class',200,e,s,gg)
var b5T=_n('text')
_rz(z,b5T,'class',201,e,s,gg)
var o6T=_oz(z,202,e,s,gg)
_(b5T,o6T)
_(e4T,b5T)
var x7T=_mz(z,'view',['bindtap',203,'class',1,'id',2],[],e,s,gg)
var o8T=_mz(z,'image',['class',206,'src',1],[],e,s,gg)
_(x7T,o8T)
var f9T=_mz(z,'image',['class',208,'src',1],[],e,s,gg)
_(x7T,f9T)
_(e4T,x7T)
_(oFR,e4T)
}
bER.wxXCkey=1
oFR.wxXCkey=1
_(lWQ,eDR)
}
else{lWQ.wxVkey=2
var c0T=_n('view')
var tGU=_n('view')
_rz(z,tGU,'class',210,e,s,gg)
var eHU=_n('text')
_rz(z,eHU,'class',211,e,s,gg)
var bIU=_oz(z,212,e,s,gg)
_(eHU,bIU)
_(tGU,eHU)
var oJU=_mz(z,'input',['bindchange',213,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(tGU,oJU)
_(c0T,tGU)
var xKU=_n('view')
_rz(z,xKU,'class',219,e,s,gg)
var oLU=_n('text')
_rz(z,oLU,'class',220,e,s,gg)
var fMU=_oz(z,221,e,s,gg)
_(oLU,fMU)
_(xKU,oLU)
var cNU=_mz(z,'input',['bindchange',222,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(xKU,cNU)
_(c0T,xKU)
var hOU=_n('view')
_rz(z,hOU,'class',228,e,s,gg)
var oPU=_n('text')
_rz(z,oPU,'class',229,e,s,gg)
var cQU=_oz(z,230,e,s,gg)
_(oPU,cQU)
_(hOU,oPU)
var oRU=_mz(z,'input',['bindinput',231,'disabled',1,'id',2,'placeholder',3,'value',4],[],e,s,gg)
_(hOU,oRU)
_(c0T,hOU)
var lSU=_n('view')
_rz(z,lSU,'class',236,e,s,gg)
var aTU=_n('text')
_rz(z,aTU,'class',237,e,s,gg)
var tUU=_oz(z,238,e,s,gg)
_(aTU,tUU)
_(lSU,aTU)
var eVU=_mz(z,'input',['bindinput',239,'disabled',1,'id',2,'placeholder',3,'value',4],[],e,s,gg)
_(lSU,eVU)
_(c0T,lSU)
var hAU=_v()
_(c0T,hAU)
if(_oz(z,244,e,s,gg)){hAU.wxVkey=1
var bWU=_n('view')
_rz(z,bWU,'class',245,e,s,gg)
var oXU=_n('text')
_rz(z,oXU,'class',246,e,s,gg)
var xYU=_oz(z,247,e,s,gg)
_(oXU,xYU)
_(bWU,oXU)
var oZU=_mz(z,'input',['bindinput',248,'disabled',1,'id',2,'placeholder',3,'value',4],[],e,s,gg)
_(bWU,oZU)
_(hAU,bWU)
}
var oBU=_v()
_(c0T,oBU)
if(_oz(z,253,e,s,gg)){oBU.wxVkey=1
var f1U=_n('view')
_rz(z,f1U,'class',254,e,s,gg)
var h3U=_n('text')
_rz(z,h3U,'class',255,e,s,gg)
var o4U=_oz(z,256,e,s,gg)
_(h3U,o4U)
_(f1U,h3U)
var c5U=_mz(z,'picker',['bindchange',257,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,263,e,s,gg)){o6U.wxVkey=1
var l7U=_n('view')
_rz(z,l7U,'class',264,e,s,gg)
var a8U=_oz(z,265,e,s,gg)
_(l7U,a8U)
_(o6U,l7U)
}
else{o6U.wxVkey=2
var t9U=_n('view')
_rz(z,t9U,'class',266,e,s,gg)
var e0U=_oz(z,267,e,s,gg)
_(t9U,e0U)
_(o6U,t9U)
}
o6U.wxXCkey=1
_(f1U,c5U)
var c2U=_v()
_(f1U,c2U)
if(_oz(z,268,e,s,gg)){c2U.wxVkey=1
var bAV=_n('view')
_rz(z,bAV,'class',269,e,s,gg)
var oBV=_mz(z,'image',['class',270,'src',1],[],e,s,gg)
_(bAV,oBV)
_(c2U,bAV)
}
c2U.wxXCkey=1
_(oBU,f1U)
}
var cCU=_v()
_(c0T,cCU)
if(_oz(z,272,e,s,gg)){cCU.wxVkey=1
var xCV=_n('view')
_rz(z,xCV,'class',273,e,s,gg)
var fEV=_n('text')
_rz(z,fEV,'class',274,e,s,gg)
var cFV=_oz(z,275,e,s,gg)
_(fEV,cFV)
_(xCV,fEV)
var hGV=_mz(z,'picker',['bindchange',276,'disabled',1,'id',2,'range',3,'rangeKey',4,'value',5],[],e,s,gg)
var oHV=_v()
_(hGV,oHV)
if(_oz(z,282,e,s,gg)){oHV.wxVkey=1
var cIV=_n('view')
_rz(z,cIV,'class',283,e,s,gg)
var oJV=_oz(z,284,e,s,gg)
_(cIV,oJV)
_(oHV,cIV)
}
else{oHV.wxVkey=2
var lKV=_n('view')
_rz(z,lKV,'class',285,e,s,gg)
var aLV=_oz(z,286,e,s,gg)
_(lKV,aLV)
_(oHV,lKV)
}
oHV.wxXCkey=1
_(xCV,hGV)
var oDV=_v()
_(xCV,oDV)
if(_oz(z,287,e,s,gg)){oDV.wxVkey=1
var tMV=_n('view')
_rz(z,tMV,'class',288,e,s,gg)
var eNV=_mz(z,'image',['class',289,'src',1],[],e,s,gg)
_(tMV,eNV)
_(oDV,tMV)
}
oDV.wxXCkey=1
_(cCU,xCV)
}
var bOV=_n('view')
_rz(z,bOV,'class',291,e,s,gg)
var xQV=_n('text')
_rz(z,xQV,'class',292,e,s,gg)
var oRV=_oz(z,293,e,s,gg)
_(xQV,oRV)
_(bOV,xQV)
var fSV=_mz(z,'picker',['bindchange',294,'disabled',1,'id',2,'mode',3,'value',4],[],e,s,gg)
var cTV=_n('view')
_rz(z,cTV,'class',299,e,s,gg)
var hUV=_oz(z,300,e,s,gg)
_(cTV,hUV)
_(fSV,cTV)
_(bOV,fSV)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,301,e,s,gg)){oPV.wxVkey=1
var oVV=_n('view')
_rz(z,oVV,'class',302,e,s,gg)
var cWV=_mz(z,'image',['class',303,'src',1],[],e,s,gg)
_(oVV,cWV)
_(oPV,oVV)
}
oPV.wxXCkey=1
_(c0T,bOV)
var oXV=_n('view')
_rz(z,oXV,'class',305,e,s,gg)
var lYV=_n('text')
_rz(z,lYV,'class',306,e,s,gg)
var aZV=_oz(z,307,e,s,gg)
_(lYV,aZV)
_(oXV,lYV)
var t1V=_mz(z,'input',['bindchange',308,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(oXV,t1V)
_(c0T,oXV)
var oDU=_v()
_(c0T,oDU)
if(_oz(z,314,e,s,gg)){oDU.wxVkey=1
var e2V=_n('view')
_rz(z,e2V,'class',315,e,s,gg)
var b3V=_n('text')
_rz(z,b3V,'class',316,e,s,gg)
var o4V=_oz(z,317,e,s,gg)
_(b3V,o4V)
_(e2V,b3V)
var x5V=_mz(z,'input',['bindinput',318,'disabled',1,'id',2,'placeholder',3,'value',4],[],e,s,gg)
_(e2V,x5V)
_(oDU,e2V)
}
var lEU=_v()
_(c0T,lEU)
if(_oz(z,323,e,s,gg)){lEU.wxVkey=1
var o6V=_n('view')
_rz(z,o6V,'class',324,e,s,gg)
var f7V=_n('text')
_rz(z,f7V,'class',325,e,s,gg)
var c8V=_oz(z,326,e,s,gg)
_(f7V,c8V)
_(o6V,f7V)
var h9V=_mz(z,'input',['bindchange',327,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(o6V,h9V)
_(lEU,o6V)
}
var aFU=_v()
_(c0T,aFU)
if(_oz(z,333,e,s,gg)){aFU.wxVkey=1
var o0V=_n('view')
_rz(z,o0V,'class',334,e,s,gg)
var cAW=_n('text')
_rz(z,cAW,'class',335,e,s,gg)
var oBW=_oz(z,336,e,s,gg)
_(cAW,oBW)
_(o0V,cAW)
var lCW=_mz(z,'input',['bindchange',337,'disabled',1,'id',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(o0V,lCW)
_(aFU,o0V)
}
var aDW=_mz(z,'view',['class',343,'style',1],[],e,s,gg)
var tEW=_n('view')
_rz(z,tEW,'class',345,e,s,gg)
var bGW=_n('text')
_rz(z,bGW,'class',346,e,s,gg)
var oHW=_oz(z,347,e,s,gg)
_(bGW,oHW)
_(tEW,bGW)
var eFW=_v()
_(tEW,eFW)
if(_oz(z,348,e,s,gg)){eFW.wxVkey=1
var xIW=_n('text')
_rz(z,xIW,'class',349,e,s,gg)
var oJW=_oz(z,350,e,s,gg)
_(xIW,oJW)
_(eFW,xIW)
}
eFW.wxXCkey=1
_(aDW,tEW)
var fKW=_n('view')
_rz(z,fKW,'class',351,e,s,gg)
var hMW=_v()
_(fKW,hMW)
var oNW=function(oPW,cOW,lQW,gg){
var tSW=_n('view')
_rz(z,tSW,'class',354,oPW,cOW,gg)
var bUW=_mz(z,'image',['class',355,'src',1],[],oPW,cOW,gg)
_(tSW,bUW)
var eTW=_v()
_(tSW,eTW)
if(_oz(z,357,oPW,cOW,gg)){eTW.wxVkey=1
var oVW=_mz(z,'view',['bindtap',358,'class',1,'data-deindex',2],[],oPW,cOW,gg)
var xWW=_mz(z,'image',['class',361,'src',1],[],oPW,cOW,gg)
_(oVW,xWW)
_(eTW,oVW)
}
eTW.wxXCkey=1
_(lQW,tSW)
return lQW
}
hMW.wxXCkey=2
_2z(z,352,oNW,e,s,gg,hMW,'item','index','qualificationImgUrl')
var cLW=_v()
_(fKW,cLW)
if(_oz(z,363,e,s,gg)){cLW.wxVkey=1
var oXW=_mz(z,'view',['bindtap',364,'class',1,'id',2],[],e,s,gg)
var fYW=_mz(z,'image',['class',367,'src',1],[],e,s,gg)
_(oXW,fYW)
_(cLW,oXW)
}
cLW.wxXCkey=1
_(aDW,fKW)
_(c0T,aDW)
var cZW=_mz(z,'view',['class',369,'style',1],[],e,s,gg)
var h1W=_n('view')
_rz(z,h1W,'class',371,e,s,gg)
var c3W=_n('text')
_rz(z,c3W,'class',372,e,s,gg)
var o4W=_oz(z,373,e,s,gg)
_(c3W,o4W)
_(h1W,c3W)
var o2W=_v()
_(h1W,o2W)
if(_oz(z,374,e,s,gg)){o2W.wxVkey=1
var l5W=_n('text')
_rz(z,l5W,'class',375,e,s,gg)
var a6W=_oz(z,376,e,s,gg)
_(l5W,a6W)
_(o2W,l5W)
}
o2W.wxXCkey=1
_(cZW,h1W)
var t7W=_n('view')
_rz(z,t7W,'class',377,e,s,gg)
var b9W=_v()
_(t7W,b9W)
var o0W=function(oBX,xAX,fCX,gg){
var hEX=_n('view')
_rz(z,hEX,'class',380,oBX,xAX,gg)
var cGX=_mz(z,'image',['class',381,'src',1],[],oBX,xAX,gg)
_(hEX,cGX)
var oFX=_v()
_(hEX,oFX)
if(_oz(z,383,oBX,xAX,gg)){oFX.wxVkey=1
var oHX=_mz(z,'view',['bindtap',384,'class',1,'data-deindex',2],[],oBX,xAX,gg)
var lIX=_mz(z,'image',['class',387,'src',1],[],oBX,xAX,gg)
_(oHX,lIX)
_(oFX,oHX)
}
oFX.wxXCkey=1
_(fCX,hEX)
return fCX
}
b9W.wxXCkey=2
_2z(z,378,o0W,e,s,gg,b9W,'item','index','otherFilesImgUrl')
var e8W=_v()
_(t7W,e8W)
if(_oz(z,389,e,s,gg)){e8W.wxVkey=1
var aJX=_mz(z,'view',['bindtap',390,'class',1,'id',2],[],e,s,gg)
var tKX=_mz(z,'image',['class',393,'src',1],[],e,s,gg)
_(aJX,tKX)
_(e8W,aJX)
}
e8W.wxXCkey=1
_(cZW,t7W)
_(c0T,cZW)
hAU.wxXCkey=1
oBU.wxXCkey=1
cCU.wxXCkey=1
oDU.wxXCkey=1
lEU.wxXCkey=1
aFU.wxXCkey=1
_(lWQ,c0T)
}
oVQ.wxXCkey=1
lWQ.wxXCkey=1
_(hSQ,cUQ)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,395,e,s,gg)){oTQ.wxVkey=1
var eLX=_n('view')
_rz(z,eLX,'class',396,e,s,gg)
var bMX=_mz(z,'button',['bindtap',397,'class',1,'type',2],[],e,s,gg)
var oNX=_oz(z,400,e,s,gg)
_(bMX,oNX)
_(eLX,bMX)
_(oTQ,eLX)
}
oTQ.wxXCkey=1
_(r,hSQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'] = [$gwx10_XC_7, './memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'];else __wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'] = $gwx10_XC_7( './memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.wxss'] = setCssToHead(["body{background:#f4f4f4}\n.",[1],"idcard-view{-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"idcard-img{margin-left:auto}\n.",[1],"arrows-view{margin-left:",[0,10],";padding-top:",[0,7],"}\n.",[1],"arrows-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"line-view{margin-top:",[0,23],"}\n.",[1],"color-line,.",[1],"line{height:",[0,2],";margin:0 auto;width:",[0,155],"}\n.",[1],"line{background-color:#e3e3e3;border-right:",[0,2]," dashed #e3e3e3}\n.",[1],"color-line{background-color:#2ab08b;border-right:",[0,2]," dashed #2ab08b}\n.",[1],"pro-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"tip-text{color:#9c9c9c;line-height:",[0,35],";margin:",[0,30]," 0 ",[0,20],"}\n.",[1],"spec-text{line-height:",[0,8],"}\n.",[1],"title-tip-view{display:inline-grid}\n.",[1],"filed-text{color:#333;font-size:",[0,30],"!important;font-weight:400}\n.",[1],"front-img{height:",[0,184],";margin-top:",[0,17],";width:",[0,288],"}\n.",[1],"box .",[1],"item .",[1],"region-placeholder{-webkit-flex:2.2;flex:2.2;font-size:",[0,30],";height:",[0,100],";text-align:right}\n.",[1],"region-placeholder{color:grey}\n.",[1],"camera-img{height:",[0,72],";left:",[0,126],";object-fit:cover;position:absolute;top:",[0,75],";width:",[0,72],"}\n.",[1],"images_box{background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:flex-start;justify-content:flex-start;width:100%}\n.",[1],"img-box{border:",[0,2]," dashed #e3e3e3;border-radius:",[0,8],";height:",[0,210],";margin-bottom:",[0,20],";margin-right:",[0,10],";position:relative;text-align:center;width:",[0,210],"}\n.",[1],"picker-placeholder{color:grey;font-size:",[0,30],"!important;font-weight:400;text-align:right}\n.",[1],"img-delete{height:",[0,50],";position:absolute;right:",[0,-16],";top:",[0,-44],";width:",[0,50],"}\n.",[1],"del-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"add-img{height:",[0,60],";margin-top:",[0,70],";width:",[0,60],"}\n.",[1],"img{height:100%;width:100%}\n.",[1],"person-info-progress{margin:",[0,20]," 0;text-align:center}\n.",[1],"progress-text{display:-webkit-flex;display:flex;font-size:",[0,30],"}\n.",[1],"pro-text{margin-left:",[0,88],"}\n.",[1],"pro-first-text{margin-left:",[0,100],"}\n.",[1],"submit-btn{background-color:#2ab08b!important;border-radius:",[0,8],"}\n.",[1],"finish-progress{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"line-view{margin-top:",[0,25],"}\n.",[1],"line{background-color:#a7a8a8;border-right:",[0,1]," dashed #a7a8a8;height:",[0,2],";margin:0 auto;width:",[0,150],"}\n.",[1],"member-rado-label{display:-webkit-flex;display:flex;margin-bottom:",[0,20],"}\n.",[1],"btn-area{bottom:0;position:fixed;width:100%}\n.",[1],"red{color:red}\n.",[1],"radio wx-radio{-webkit-transform:scale(.8);transform:scale(.8)}\n.",[1],"radio{margin-right:",[0,40],"}\n.",[1],"list_img_padding{line-height:65px!important;padding:",[0,20]," 0}\n.",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"right_width,.",[1],"text_input.",[1],"right_width{width:",[0,420],"}\n.",[1],"box{background:#fff;border-radius:",[0,10],";padding:0 ",[0,20]," ",[0,110],"}\n.",[1],"box .",[1],"item{border-bottom:",[0,1]," solid #ccc;display:-webkit-flex;display:flex;line-height:",[0,100],"}\n.",[1],"box .",[1],"item:nth-last-of-type(1){border:none}\n.",[1],"box .",[1],"item wx-text{font-size:",[0,28],"}\n.",[1],"box .",[1],"item wx-input{font-size:",[0,30],";font-weight:400;text-align:right}\n.",[1],"box .",[1],"item wx-input,.",[1],"box .",[1],"item wx-picker{-webkit-flex:2.2;flex:2.2;height:",[0,100],"}\n.",[1],"box .",[1],"item .",[1],"picker{font-size:",[0,30],";height:",[0,100],";text-align:right}\n.",[1],"btn{background:#2ab08b;border-radius:",[0,10],";color:#fff;font-size:",[0,30],";height:",[0,90],";line-height:",[0,90],";margin:0 ",[0,30],";text-align:center}\n.",[1],"btn-sq-box wx-view{margin:",[0,100]," 0;text-align:center;width:100%}\n.",[1],"btn-sq{background:#2ab08b;color:#fff;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin:0 ",[0,25],"}\n.",[1],"imgs-wrap{border:",[0,2]," dashed #2ab08b;border-radius:",[0,8],";height:",[0,216],";position:relative;text-align:center;width:",[0,320],"}\n.",[1],"section__inner{-webkit-flex:1;flex:1;margin-left:",[0,-250],"}\n.",[1],"cover-img{left:0;object-fit:cover;position:absolute;top:0}\n.",[1],"cover-img,.",[1],"img-input{height:",[0,101],";width:",[0,101],"}\n.",[1],"tab{background:#f6f6f6;color:#333;display:block;font-size:",[0,36],";margin:",[0,10],";overflow-x:scroll;text-align:center;white-space:nowrap}\n.",[1],"tab .",[1],"item{display:inline-block;margin:0 ",[0,36],"}\n.",[1],"tab .",[1],"item.",[1],"ac{color:#2ab08b;position:relative}\n.",[1],"tab .",[1],"item.",[1],"ac::after{background:#2ab08b;bottom:0;content:\x22\x22;height:",[0,4],";left:50%;margin-left:",[0,-97],";position:absolute;width:",[0,194],"}\n.",[1],"wran-box{background-color:#fae5e5;border-radius:4px;font-size:",[0,30],";height:auto;line-height:",[0,40],";margin:",[0,30],";padding:",[0,30],"}\n.",[1],"wran-title .",[1],"wran-img{height:",[0,24],";margin-right:",[0,10],";width:",[0,27],"}\n.",[1],"wran-box .",[1],"wran-text{color:#db3434}\n.",[1],"wran-list .",[1],"wran-text{font-weight:700}\n.",[1],"wran-inner,.",[1],"wran-list{display:-webkit-flex;display:flex;line-height:",[0,46],"}\n.",[1],"wran-inner{-webkit-flex-direction:column;flex-direction:column;line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"dsc-text{border:1px solid #333;border-radius:50%;display:inline-block;font-size:",[0,24],";height:",[0,24],";line-height:",[0,24],";margin:",[0,5]," ",[0,10],";text-align:center;width:",[0,38],"}\n.",[1],"picker_icon{height:",[0,12],";margin-top:",[0,30],";position:absolute;right:",[0,20],";width:",[0,18],"}\n.",[1],"text_input{border:",[0,1]," solid #ccc;border-radius:",[0,4],";color:#666;font-size:",[0,24],";height:",[0,66],";line-height:",[0,66],";padding-left:",[0,18],";position:relative;width:",[0,524],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./memberVerify/pages/unitMemberWrite/unitMemberWrite.wxss:1:3019)",{path:"./memberVerify/pages/unitMemberWrite/unitMemberWrite.wxss"});
}