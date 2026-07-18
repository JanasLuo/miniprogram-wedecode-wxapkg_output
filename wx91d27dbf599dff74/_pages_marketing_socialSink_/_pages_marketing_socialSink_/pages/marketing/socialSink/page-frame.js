var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/components/loading/loading',{"component":true,"usingComponents":{"popup":"../popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/components/popup/popup',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/errorPage/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/flotShareBtn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/luck-reward/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/music-btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/navBar/index',{"component":true,"usingComponents":{"nav-bar":"../../../../../../components/nav-bar/nav-bar","popup":"./../../../components/popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/vedioComp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/index',{"navigationBarTitleText":"","navigationStyle":"custom","onReachBottomDistance":200,"usingComponents":{"subscribe-guider":"/pages/common-components/subscribe-guider/index","loading":"./../components/loading/loading","nav-bar":"./components/navBar/index","error-page":"./components/errorPage/index","music-btn":"./components/music-btn/index","luck-reward":"./components/luck-reward/index","flot-share-btn":"./components/flotShareBtn/index","video-comp":"./components/vedioComp/index","bind-layer":"../../../common-components/bind-layer/bind-layer"},"componentPlaceholder":{"bind-layer":"view","subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/marketing/socialSink/index/index",["common/toast/toast"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71 || [];
__WXML_GLOBAL__.ops_set.$gwx71=z;
__WXML_GLOBAL__.ops_init.$gwx71=true;
var nv_require=function(){var nnm={"p_./pages/marketing/socialSink/utils/common.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']={};
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common'] =f_['./pages/marketing/socialSink/utils/common.wxs'] || nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common']();

f_['./pages/marketing/socialSink/utils/common.wxs'] = nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_prizeTofixed2 = (function (nv_price){if (nv_isValidPrice(nv_price))return('' + nv_parseFloat(nv_price).nv_toFixed(2)); else return('0.00')});var nv_isValidPrice = (function (nv_price){return(!nv_isNaN(nv_price) && (nv_price > 0 || nv_price === 0 || nv_price === '0'))});var nv_atLeastZero = (function (nv_num){return(nv_num > 0 ? nv_num:0)});var nv_keyAddWrap = (function (nv_keys){if (!nv_keys)return('');;var nv_lens = nv_keys.nv_length;return(nv_keys.nv_slice(0,nv_lens / 2) + '\n' + nv_keys.nv_slice(nv_lens / 2,nv_lens))});nv_module.nv_exports = ({nv_prizeTofixed2:nv_prizeTofixed2,nv_atLeastZero:nv_atLeastZero,nv_keyAddWrap:nv_keyAddWrap,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx71();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/marketing/socialSink/utils/common.wxss'))__COMMON_STYLESHEETS__['./pages/marketing/socialSink/utils/common.wxss']=[".",[1],"gen-flex{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"gen-bkg{background-size:100% auto;background-repeat:no-repeat}\n.",[1],"gen-oneline{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"gen-wrap{white-space:pre-wrap}\n.",[1],"gen-twoline{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;-webkit-line-clamp:2}\n.",[1],"ellipse{white-space:nowrap;-o-text-overflow:ellipsis}\n.",[1],"ellipse,.",[1],"ellipse2{overflow:hidden;text-overflow:ellipsis}\n.",[1],"ellipse2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.",[1],"bgcover{background-size:cover}\n.",[1],"bgcontain,.",[1],"bgcover{background-position:50%;background-repeat:no-repeat}\n.",[1],"bgcontain{background-size:contain}\n.",[1],"flex-column{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-column,.",[1],"flex-row{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"flex-row,.",[1],"flex-start{-webkit-flex-direction:row;flex-direction:row}\n.",[1],"flex-start{display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start;-webkit-align-items:center;align-items:center}\n.",[1],"wobble-ver-right{-webkit-animation:wobble-ver-right 2s linear infinite both;animation:wobble-ver-right 2s linear infinite both}\n@-webkit-keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}@keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}.",[1],"my-transition{transition:all .5s ease-out}\n.",[1],"gray{-webkit-filter:grayscale(100%) saturate(20%);filter:grayscale(100%) saturate(20%)}\n.",[1],"effect-animation{position:relative;overflow:hidden}\n.",[1],"effect-animation:after{will-change:transform,opacity;position:absolute;content:\x22\x22;opacity:.5;background:#fff;height:200%;width:10%;left:-50%;top:-35%;-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0);z-index:1;-webkit-animation:effectanm 2s 0s infinite;animation:effectanm 2s 0s infinite}\n@-webkit-keyframes effectanm{50%{-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0)}\nto{-webkit-transform:rotate(45deg) translate3d(50vw,-50vw,0);transform:rotate(45deg) translate3d(50vw,-50vw,0)}\n}@keyframes effectanm{50%{-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0)}\nto{-webkit-transform:rotate(45deg) translate3d(50vw,-50vw,0);transform:rotate(45deg) translate3d(50vw,-50vw,0)}\n}",];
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/marketing/socialSink/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/marketing/socialSink/');$gwx71_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_0 || [];
function gz$gwx71_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[1,0]])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'dot-carousel'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_0=true;
var x=['./pages/marketing/socialSink/components/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_0_1()
var oB=_mz(z,'popup',['contentStyle',0,'noClose',1,'show',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
_(xC,oD)
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/components/loading/loading.wxml'] = [$gwx71_XC_0, './pages/marketing/socialSink/components/loading/loading.wxml'];else __wxAppCode__['pages/marketing/socialSink/components/loading/loading.wxml'] = $gwx71_XC_0( './pages/marketing/socialSink/components/loading/loading.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/components/loading/loading.wxss'] = setCssToHead([".",[1],"dot-carousel{position:relative;left:",[0,-10034],";width:",[0,40],";height:",[0,40],";border-radius:100%;background-color:#9880ff;color:#9880ff;box-shadow:",[0,9984]," 0 0 0 #ff8b00,",[0,10034]," 0 0 0 #ff1c01,",[0,10084]," 0 0 0 #b400ff;-webkit-animation:dot-carousel 1.5s linear infinite;animation:dot-carousel 1.5s linear infinite}\n@-webkit-keyframes dot-carousel{0%{box-shadow:",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff}\n50%{box-shadow:",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01}\nto{box-shadow:",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00}\n}@keyframes dot-carousel{0%{box-shadow:",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff}\n50%{box-shadow:",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01}\nto{box-shadow:",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00}\n}",],undefined,{path:"./pages/marketing/socialSink/components/loading/loading.wxss"});
}$gwx71_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_1 || [];
function gz$gwx71_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup_wrap'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'currentShow']])
Z([3,'popup_mask'])
Z([[7],[3,'currentInited']])
Z([3,'popup'])
Z([a,[3,'popup_content '],[[2,'+'],[[2,'+'],[[7],[3,'transition']],[1,' ']],[[7],[3,'type']]]])
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[[7],[3,'noClose']]])
Z([3,'onClose'])
Z([a,[3,'popup_content_close '],[[7],[3,'transition']]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_1=true;
var x=['./pages/marketing/socialSink/components/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_1_1()
var cF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',5,e,s,gg)
var lK=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var tM=_n('slot')
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,8,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
_(aL,eN)
}
aL.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
}
hG.wxXCkey=1
oH.wxXCkey=1
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/components/popup/popup.wxml'] = [$gwx71_XC_1, './pages/marketing/socialSink/components/popup/popup.wxml'];else __wxAppCode__['pages/marketing/socialSink/components/popup/popup.wxml'] = $gwx71_XC_1( './pages/marketing/socialSink/components/popup/popup.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/components/popup/popup.wxss'] = setCssToHead([".",[1],"popup{position:fixed;top:0;left:0;width:100%;height:100vh;-webkit-transform-origin:center center;transform-origin:center center}\n.",[1],"popup_wrap{position:fixed;top:50%;left:50%;width:0;height:0;z-index:1002}\n.",[1],"popup_mask{position:fixed;top:0;bottom:0;left:0;right:0;background:rgba(0,0,0,.8)}\n.",[1],"popup_content{position:absolute;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"popup_content.",[1],"center{top:50%;left:50%;opacity:0;-webkit-transform-origin:top left;transform-origin:top left;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\n.",[1],"popup_content.",[1],"center.",[1],"show{-webkit-animation:centerShowAni .5s cubic-bezier(.17,.67,.44,1.18) forwards;animation:centerShowAni .5s cubic-bezier(.17,.67,.44,1.18) forwards}\n.",[1],"popup_content.",[1],"center.",[1],"hide{-webkit-animation:centerHideAni .2s ease-in-out forwards;animation:centerHideAni .2s ease-in-out forwards}\n.",[1],"popup_content.",[1],"bottom{left:50%;bottom:0;opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n.",[1],"popup_content.",[1],"bottom.",[1],"show{-webkit-animation:bottomShowAni .5s forwards;animation:bottomShowAni .5s forwards}\n.",[1],"popup_content.",[1],"bottom.",[1],"hide{-webkit-animation:bottomHideAni .3s ease-in-out forwards;animation:bottomHideAni .3s ease-in-out forwards}\n.",[1],"popup_content_close{margin-top:",[0,17],";width:",[0,60],";height:",[0,60],";background:url(https://img12.360buyimg.com/img/s180x180_jfs/t1/111931/5/13448/1748/5f21004bE45fd5545/ab5e5802bc163709.png.dpg);background-size:100% 100%;background-position:50%;background-repeat:no-repeat}\n@-webkit-keyframes centerShowAni{0%{opacity:0;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\nto{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\n}@keyframes centerShowAni{0%{opacity:0;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\nto{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\n}@-webkit-keyframes centerHideAni{0%{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\nto{opacity:0;-webkit-transform:scale(.5) translate(-50%,-50%);transform:scale(.5) translate(-50%,-50%)}\n}@keyframes centerHideAni{0%{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\nto{opacity:0;-webkit-transform:scale(.5) translate(-50%,-50%);transform:scale(.5) translate(-50%,-50%)}\n}@-webkit-keyframes bottomShowAni{0%{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\nto{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\n}@keyframes bottomShowAni{0%{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\nto{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\n}@-webkit-keyframes bottomHideAni{0%{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\nto{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n}@keyframes bottomHideAni{0%{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\nto{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n}",],undefined,{path:"./pages/marketing/socialSink/components/popup/popup.wxss"});
}$gwx71_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_2 || [];
function gz$gwx71_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-page'])
Z([3,'none'])
Z([3,'false'])
Z([3,'error-page-image'])
Z([a,[3,'background-image:url('],[[6],[[7],[3,'isReuestqError']],[3,'icon']],[3,');']])
Z([3,'error-page-title'])
Z([a,[[6],[[7],[3,'isReuestqError']],[3,'title']]])
Z([3,'onClickBtn'])
Z([3,'error-page-btn'])
Z([a,[[6],[[7],[3,'isReuestqError']],[3,'btnText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_2=true;
var x=['./pages/marketing/socialSink/index/components/errorPage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_2_1()
var oP=_mz(z,'view',['class',0,'hoverClass',1,'hoverStopPropagation',1],[],e,s,gg)
var xQ=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
_(oP,xQ)
var oR=_n('view')
_rz(z,oR,'class',5,e,s,gg)
var fS=_oz(z,6,e,s,gg)
_(oR,fS)
_(oP,oR)
var cT=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var hU=_oz(z,9,e,s,gg)
_(cT,hU)
_(oP,cT)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/errorPage/index.wxml'] = [$gwx71_XC_2, './pages/marketing/socialSink/index/components/errorPage/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/errorPage/index.wxml'] = $gwx71_XC_2( './pages/marketing/socialSink/index/components/errorPage/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/errorPage/index.wxss'] = setCssToHead([".",[1],"error-page{width:100vw;height:100vh;background:linear-gradient(180deg,#fff9e8,#fff);padding-top:",[0,400],";overflow:hidden;box-sizing:border-box}\n.",[1],"error-page-image{margin:0 auto;height:",[0,324],";width:",[0,324],";background-position:50%;background-repeat:no-repeat;background-size:",[0,288]," ",[0,213],"}\n.",[1],"error-page-title{height:",[0,100],";line-height:",[0,70],";font-size:",[0,36],";color:#ae512d}\n.",[1],"error-page-btn,.",[1],"error-page-title{text-align:center;font-family:PingFang SC;font-weight:700}\n.",[1],"error-page-btn{margin:0 auto;width:",[0,406],";height:",[0,106],";background-image:url(https://img14.360buyimg.com/imagetools/jfs/t1/157433/16/29235/6097/62e7a2bcE5d7b8dc9/3fd183a3c83eb93e.png);background-position:50%;background-repeat:no-repeat;background-size:contain;line-height:",[0,96],";font-size:",[0,44],";color:#fff}\n",],undefined,{path:"./pages/marketing/socialSink/index/components/errorPage/index.wxss"});
}$gwx71_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_3 || [];
function gz$gwx71_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flot-share-btn'])
Z([3,'none'])
Z([3,'false'])
Z([3,'flot-share-btn-fixed'])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'pageData']],[3,'ruleCopy']])
Z([3,'flot-share-btn-desc'])
Z(z[1])
Z(z[2])
Z([3,'flot-share-btn-desc-left'])
Z(z[1])
Z(z[2])
Z([3,'flot-share-btn-desc-right'])
Z(z[1])
Z(z[2])
Z([3,'text'])
Z(z[1])
Z(z[2])
Z([a,[3,'\n                    '],[[6],[[7],[3,'pageData']],[3,'ruleCopy']],[3,'\n                ']])
Z([3,'flot-share-btn-share'])
Z(z[1])
Z(z[2])
Z([3,'clickChangeTemplate'])
Z([3,'flot-share-btn-left'])
Z(z[1])
Z(z[2])
Z([a,[3,'background-image:url('],[[2,'||'],[[6],[[7],[3,'pageData']],[3,'exchangeTemplateIcon']],[[7],[3,'tplIcon']]],[3,');']])
Z([3,'flot-share-btn-right'])
Z(z[1])
Z(z[2])
Z([3,'onShareInfo'])
Z([3,'btn-share invite-btn img-size common'])
Z(z[1])
Z([3,'share'])
Z([a,z[19][1],[[6],[[7],[3,'pageData']],[3,'buttonCopy']],z[19][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_3=true;
var x=['./pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_3_1()
var cW=_mz(z,'view',['class',0,'hoverClass',1,'hoverStopPropagation',1],[],e,s,gg)
var oX=_mz(z,'view',['class',3,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,6,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'view',['class',7,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var t1=_mz(z,'view',['class',10,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
_(aZ,t1)
var e2=_mz(z,'view',['class',13,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var b3=_mz(z,'view',['class',16,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var o4=_oz(z,19,e,s,gg)
_(b3,o4)
_(e2,b3)
_(aZ,e2)
_(lY,aZ)
}
var x5=_mz(z,'view',['class',20,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var o6=_mz(z,'view',['bind:tap',23,'class',1,'hoverClass',2,'hoverStopPropagation',3,'style',4],[],e,s,gg)
_(x5,o6)
var f7=_mz(z,'view',['class',28,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var c8=_mz(z,'button',['bindtap',31,'class',1,'hoverClass',2,'openType',3],[],e,s,gg)
var h9=_oz(z,35,e,s,gg)
_(c8,h9)
_(f7,c8)
_(x5,f7)
_(oX,x5)
lY.wxXCkey=1
_(cW,oX)
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'] = [$gwx71_XC_3, './pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'] = $gwx71_XC_3( './pages/marketing/socialSink/index/components/flotShareBtn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/flotShareBtn/index.wxss'] = setCssToHead([[2,"./pages/marketing/socialSink/utils/common.wxss"],".",[1],"flot-share-btn{height:0;width:0;line-height:0}\n.",[1],"flot-share-btn-fixed{position:fixed;z-index:100;width:100vw;height:",[0,220],";bottom:0;left:0;background:linear-gradient(180deg,transparent,rgba(0,0,0,.7));display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flot-share-btn-desc{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;height:",[0,28],"}\n.",[1],"flot-share-btn-desc-left{margin-right:",[0,50],";width:",[0,108],";height:100%}\n.",[1],"flot-share-btn-desc-right{width:",[0,504],"}\n.",[1],"flot-share-btn-desc-right,.",[1],"flot-share-btn-desc-right .",[1],"text{height:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"flot-share-btn-desc-right .",[1],"text{padding:0 ",[0,12],";background:rgba(0,0,0,.5);border:",[0,1]," solid hsla(0,0%,56.5%,.5);border-radius:",[0,28],";font-size:",[0,20],";font-family:PingFang SC;font-weight:400;color:#fff}\n.",[1],"flot-share-btn-share{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;margin-top:",[0,16],";height:",[0,124],";width:100%}\n.",[1],"flot-share-btn-left{width:",[0,108],";margin-right:",[0,50],";background-image:url(https://img14.360buyimg.com/imagetools/jfs/t1/217528/3/24053/5134/63886e24Ed824bb78/3108a22cf1956450.png);background-size:",[0,108]," ",[0,108],"}\n.",[1],"flot-share-btn-left,.",[1],"flot-share-btn-right{height:",[0,124],";background-position:bottom;background-repeat:no-repeat}\n.",[1],"flot-share-btn-right{width:",[0,504],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/122957/14/33495/4752/63886e24Ef907e9be/a534ab67d4c3f40e.png);background-size:",[0,504]," ",[0,124],"}\n.",[1],"flot-share-btn .",[1],"btn-share{width:100%;height:100%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;font-size:",[0,48],";font-family:JDZhengHT;font-weight:700;color:#fff;margin:0;padding:0;text-shadow:none;box-shadow:none;outline:none;background-color:transparent;border:0}\n.",[1],"flot-share-btn .",[1],"btn-share:hover{border:none}\n.",[1],"flot-share-btn .",[1],"btn-share:focus{outline:none}\n.",[1],"flot-share-btn .",[1],"btn-share:after{display:none}\n",],undefined,{path:"./pages/marketing/socialSink/index/components/flotShareBtn/index.wxss"});
}$gwx71_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_4 || [];
function gz$gwx71_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reward gen-flex'])
Z([3,'luck-red gen-flex gen-bkg'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[7],[3,'isOpened']],[[6],[[7],[3,'IMG']],[3,'REWARD_OPENED']],[[6],[[7],[3,'IMG']],[3,'REWARD_NO_OPEN']]],[3,')']])
Z([3,'logo'])
Z([[6],[[7],[3,'IMG']],[3,'JD_LOGO']])
Z([3,'openRule'])
Z([3,'rule'])
Z([a,[3,'规则 '],[1,'\x3e']])
Z([[2,'=='],[[7],[3,'isOpened']],[1,false]])
Z([3,'attract-text gen-oneline'])
Z([a,[3,'\n                '],[[2,'?:'],[[7],[3,'hasMaxNum']],[[2,'+'],[[2,'+'],[1,'第'],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']]],[1,'个人红包最大哦']],[1,'头像最美的人红包最大哦']],[3,'\n            ']])
Z([3,'btn'])
Z([3,'clickBtn'])
Z([3,'gen-btn try-btn'])
Z([3,'试试手气'])
Z([[7],[3,'isShowHand']])
Z([3,'hand wobble-ver-right'])
Z([[6],[[7],[3,'IMG']],[3,'HAND']])
Z([[2,'>'],[[7],[3,'currentAmount']],[1,0]])
Z([3,'opened-text opened-hasreward gen-oneline'])
Z([3,'无门槛红包 购物抵扣'])
Z([3,'myreward'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'prizeTofixed2']],[[5],[[7],[3,'currentAmount']]]]])
Z(z[11])
Z([3,'goToUse'])
Z([3,'gen-btn use-btn'])
Z([a,[3,'去使用 '],z[7][2]])
Z([[7],[3,'isMaxHb']])
Z([3,'red-biggest'])
Z([[6],[[7],[3,'IMG']],[3,'RED_BIGGEST']])
Z([a,[3,'attract-text opened-text '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'NOREWARD_TEXT']],[3,'length']],[1,12]],[1,'noreward-text-2line'],[1,'']]])
Z([a,z[10][1],[[2,'||'],[[7],[3,'NOREWARD_TEXT']],[1,'哎呀，红包溜走啦～']],z[10][3]])
Z([[7],[3,'isShowRewardList']])
Z([3,'reward-list gen-flex swing-in-top-fwd'])
Z([[7],[3,'memberList']])
Z([3,'index'])
Z([3,'reward-item'])
Z([3,'serial'])
Z([a,[[6],[[7],[3,'item']],[3,'orderValue']],[3,'.']])
Z([3,'portrait'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'headImg']],[[6],[[7],[3,'IMG']],[3,'DEFAULT_PORTRAIT']]])
Z([3,'middle'])
Z([3,'nick-name'])
Z([3,'name gen-oneline'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([[6],[[7],[3,'item']],[3,'koi']])
Z([3,'big-text gen-oneline'])
Z([a,[3,'\n                        '],[[2,'?:'],[[2,'&&'],[[7],[3,'hasMaxNum']],[[2,'=='],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']],[[6],[[7],[3,'item']],[3,'orderValue']]]],[[2,'+'],[[2,'+'],[1,'第'],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']]],[1,'个人, 红包最大']],[1,'头像最美, 红包最大']],[3,'\n                    ']])
Z([3,'date'])
Z([a,[[6],[[7],[3,'item']],[3,'createTime']]])
Z([3,'cash'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'prizeTofixed2']],[[5],[[6],[[7],[3,'item']],[3,'prizeAmount']]]]])
Z([3,'retain-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_4=true;
var x=['./pages/marketing/socialSink/index/components/luck-reward/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_4_1()
var cAB=_n('view')
_rz(z,cAB,'class',0,e,s,gg)
var lCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tEB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lCB,tEB)
var eFB=_mz(z,'text',['catch:tap',5,'class',1],[],e,s,gg)
var bGB=_oz(z,7,e,s,gg)
_(eFB,bGB)
_(lCB,eFB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,8,e,s,gg)){aDB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',9,e,s,gg)
var xIB=_oz(z,10,e,s,gg)
_(oHB,xIB)
_(aDB,oHB)
var oJB=_n('view')
_rz(z,oJB,'class',11,e,s,gg)
var cLB=_mz(z,'view',['catch:tap',12,'class',1],[],e,s,gg)
var hMB=_oz(z,14,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,15,e,s,gg)){fKB.wxVkey=1
var oNB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(fKB,oNB)
}
fKB.wxXCkey=1
_(aDB,oJB)
}
else if(_oz(z,18,e,s,gg)){aDB.wxVkey=2
var oPB=_n('view')
_rz(z,oPB,'class',19,e,s,gg)
var lQB=_oz(z,20,e,s,gg)
_(oPB,lQB)
_(aDB,oPB)
var aRB=_n('view')
_rz(z,aRB,'class',21,e,s,gg)
var tSB=_oz(z,22,e,s,gg)
_(aRB,tSB)
_(aDB,aRB)
var eTB=_n('view')
_rz(z,eTB,'class',23,e,s,gg)
var bUB=_mz(z,'view',['catch:tap',24,'class',1],[],e,s,gg)
var oVB=_oz(z,26,e,s,gg)
_(bUB,oVB)
_(eTB,bUB)
_(aDB,eTB)
var cOB=_v()
_(aDB,cOB)
if(_oz(z,27,e,s,gg)){cOB.wxVkey=1
var xWB=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(cOB,xWB)
}
cOB.wxXCkey=1
}
else{aDB.wxVkey=3
var oXB=_n('view')
_rz(z,oXB,'class',30,e,s,gg)
var fYB=_oz(z,31,e,s,gg)
_(oXB,fYB)
_(aDB,oXB)
}
aDB.wxXCkey=1
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,32,e,s,gg)){oBB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',33,e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('view')
_rz(z,t7B,'class',36,o4B,c3B,gg)
var e8B=_n('view')
_rz(z,e8B,'class',37,o4B,c3B,gg)
var b9B=_oz(z,38,o4B,c3B,gg)
_(e8B,b9B)
_(t7B,e8B)
var o0B=_mz(z,'image',['class',39,'src',1],[],o4B,c3B,gg)
_(t7B,o0B)
var xAC=_n('view')
_rz(z,xAC,'class',41,o4B,c3B,gg)
var oBC=_n('view')
_rz(z,oBC,'class',42,o4B,c3B,gg)
var cDC=_n('view')
_rz(z,cDC,'class',43,o4B,c3B,gg)
var hEC=_oz(z,44,o4B,c3B,gg)
_(cDC,hEC)
_(oBC,cDC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,45,o4B,c3B,gg)){fCC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',46,o4B,c3B,gg)
var cGC=_oz(z,47,o4B,c3B,gg)
_(oFC,cGC)
_(fCC,oFC)
}
fCC.wxXCkey=1
_(xAC,oBC)
var oHC=_n('view')
_rz(z,oHC,'class',48,o4B,c3B,gg)
var lIC=_oz(z,49,o4B,c3B,gg)
_(oHC,lIC)
_(xAC,oHC)
_(t7B,xAC)
var aJC=_n('view')
_rz(z,aJC,'class',50,o4B,c3B,gg)
var tKC=_oz(z,51,o4B,c3B,gg)
_(aJC,tKC)
_(t7B,aJC)
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,34,o2B,e,s,gg,h1B,'item','index','index')
_(oBB,cZB)
}
var eLC=_n('view')
_rz(z,eLC,'class',52,e,s,gg)
_(cAB,eLC)
oBB.wxXCkey=1
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = [$gwx71_XC_4, './pages/marketing/socialSink/index/components/luck-reward/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = $gwx71_XC_4( './pages/marketing/socialSink/index/components/luck-reward/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxss'] = setCssToHead([[2,"./pages/marketing/socialSink/utils/common.wxss"],".",[1],"reward{font-family:JDZH-Regular;margin-top:",[0,48],"}\n.",[1],"reward .",[1],"luck-red{width:",[0,552],";height:",[0,320],";border-radius:",[0,28],";position:relative;background-color:#f8070e;z-index:1}\n.",[1],"reward .",[1],"luck-red .",[1],"logo{width:",[0,140],";height:",[0,66],";position:absolute;left:",[0,-14],"}\n.",[1],"reward .",[1],"luck-red .",[1],"rule{font-size:",[0,20],";font-weight:400;color:#ffb600;position:absolute;top:",[0,20],";right:",[0,17],"}\n.",[1],"reward .",[1],"luck-red .",[1],"attract-text{max-width:",[0,520],";font-weight:700;color:#fff;font-size:",[0,40],";text-align:center;margin-top:",[0,92],"}\n.",[1],"reward .",[1],"luck-red .",[1],"opened-text{color:#ae512d}\n.",[1],"reward .",[1],"luck-red .",[1],"noreward-text-2line{width:",[0,401],";font-size:",[0,32],";font-weight:400;color:#ae512d;margin-top:",[0,84],"}\n.",[1],"reward .",[1],"luck-red .",[1],"opened-hasreward{font-size:",[0,28],";font-weight:400;margin-top:",[0,54],"}\n.",[1],"reward .",[1],"luck-red .",[1],"myreward{max-width:",[0,300],";font-size:",[0,60],";font-weight:400;color:red;line-height:",[0,46],";margin-top:",[0,16],"}\n.",[1],"reward .",[1],"luck-red .",[1],"myreward:before{content:\x22¥\x22;font-size:",[0,40],"}\n.",[1],"reward .",[1],"luck-red .",[1],"red-biggest{width:",[0,140],";height:",[0,140],";position:absolute;top:",[0,44],";right:",[0,28],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn{position:absolute;bottom:",[0,58],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"gen-btn{width:",[0,340],";height:",[0,90],";background:#fcff00;border-radius:",[0,50],";font-size:",[0,40],";font-weight:700;text-align:center;line-height:",[0,90],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"try-btn{color:#ff3845}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"use-btn{border:",[0,2]," solid red;color:#ff1110}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"hand{position:absolute;bottom:",[0,-60],";right:",[0,-60],";width:",[0,120],";height:",[0,120],"}\n.",[1],"reward .",[1],"reward-list{width:",[0,640],";border-top:",[0,72]," solid;border-bottom:",[0,10]," solid;border-image-source:url(https://img30.360buyimg.com/img/jfs/t1/155165/1/28228/4619/63895b50E3e4fbf3c/3fcf6113e96448d4.png);border-image-slice:72 0 16 0 fill;border-image-width:1 0 2;padding-top:",[0,36],";margin-top:",[0,-58],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item{height:",[0,68],";width:",[0,640],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;padding:0 ",[0,32],";margin-bottom:",[0,24],";box-sizing:border-box}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"serial{font-size:",[0,24],";font-weight:400;color:#1a191a;width:",[0,30],";margin-right:",[0,16],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"portrait{width:",[0,68],";height:",[0,68],";margin-right:",[0,20],";border-radius:50%}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name{display:-webkit-flex;display:flex;-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name .",[1],"name{max-width:",[0,126],";font-size:",[0,24],";font-weight:400;color:#1a191a}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name .",[1],"big-text{max-width:",[0,260],";background:#ffe7e7;border:",[0,1]," solid red;border-radius:",[0,28],";font-size:",[0,20],";font-weight:400;color:red;padding:",[0,2]," ",[0,8],";margin-left:",[0,12],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"date{font-size:",[0,20],";font-weight:400;color:#8c8c8c}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"cash{margin-left:auto;font-size:",[0,32],";font-weight:400;color:red}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"cash:before{content:\x22¥\x22}\n.",[1],"retain-area{height:",[0,250],"}\n.",[1],"swing-in-top-fwd{-webkit-animation:swing-in-top-fwd 1s cubic-bezier(.175,.885,.32,1.275) both;animation:swing-in-top-fwd 1s cubic-bezier(.175,.885,.32,1.275) both}\n@-webkit-keyframes swing-in-top-fwd{0%{-webkit-transform:rotateX(-100deg);transform:rotateX(-100deg);-webkit-transform-origin:top;transform-origin:top;opacity:0}\nto{-webkit-transform:rotateX(0deg);transform:rotateX(0deg);-webkit-transform-origin:top;transform-origin:top;opacity:1}\n}@keyframes swing-in-top-fwd{0%{-webkit-transform:rotateX(-100deg);transform:rotateX(-100deg);-webkit-transform-origin:top;transform-origin:top;opacity:0}\nto{-webkit-transform:rotateX(0deg);transform:rotateX(0deg);-webkit-transform-origin:top;transform-origin:top;opacity:1}\n}",],undefined,{path:"./pages/marketing/socialSink/index/components/luck-reward/index.wxss"});
}$gwx71_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_5 || [];
function gz$gwx71_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'music-position music-container'])
Z([3,'playMusic'])
Z([a,[3,'music-img rotate-center '],[[2,'?:'],[[7],[3,'isPlay']],[1,'running'],[1,'pause']]])
Z([[6],[[7],[3,'IMG']],[3,'MUSIC']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_5=true;
var x=['./pages/marketing/socialSink/index/components/music-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_5_1()
var oNC=_v()
_(r,oNC)
if(_oz(z,0,e,s,gg)){oNC.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',1,e,s,gg)
var oPC=_mz(z,'image',['catch:tap',2,'class',1,'src',2],[],e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
}
oNC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = [$gwx71_XC_5, './pages/marketing/socialSink/index/components/music-btn/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = $gwx71_XC_5( './pages/marketing/socialSink/index/components/music-btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxss'] = setCssToHead([".",[1],"music-container{display:inline-block}\n.",[1],"music-img{width:",[0,80],";height:",[0,80],"}\n.",[1],"rotate-center{-webkit-animation:rotate-center 3s linear infinite both;animation:rotate-center 3s linear infinite both}\n.",[1],"pause{-webkit-animation-play-state:paused;animation-play-state:paused}\n.",[1],"running{-webkit-animation-play-state:running;animation-play-state:running}\n@-webkit-keyframes rotate-center{0%{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate-center{0%{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}",],undefined,{path:"./pages/marketing/socialSink/index/components/music-btn/index.wxss"});
}$gwx71_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_6 || [];
function gz$gwx71_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'customNavbarData']])
Z([1,true])
Z([[7],[3,'backPopVisible']])
Z([3,'guide-back'])
Z([3,'onClosePopBtn'])
Z([3,'guide-back-close'])
Z([3,'guide-back-box'])
Z([a,[3,'background-image:url('],[[2,'||'],[[6],[[7],[3,'retainPopUpInfo']],[3,'image']],[[7],[3,'backPopBgImage']]],[3,');']])
Z([3,'guide-back-box-bottom'])
Z([3,'none'])
Z([3,'false'])
Z([3,'guide-back-box-btns'])
Z([3,'onCanclePopBtn'])
Z([3,'guide-back-box-left'])
Z([a,[3,'\n                        '],[[6],[[7],[3,'retainPopUpInfo']],[3,'leaveButtonText']],[3,'\n                    ']])
Z([3,'onOkPopBtn'])
Z([3,'guide-back-box-right'])
Z([a,z[17][1],[[6],[[7],[3,'retainPopUpInfo']],[3,'stayButtonText']],z[17][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_6=true;
var x=['./pages/marketing/socialSink/index/components/navBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_6_1()
var cRC=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,cRC)
var hSC=_mz(z,'popup',['noClose',4,'show',1],[],e,s,gg)
var oTC=_n('view')
_rz(z,oTC,'class',6,e,s,gg)
var cUC=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
_(oTC,cUC)
var oVC=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var lWC=_mz(z,'view',['class',11,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var aXC=_n('view')
_rz(z,aXC,'class',14,e,s,gg)
var tYC=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var eZC=_oz(z,17,e,s,gg)
_(tYC,eZC)
_(aXC,tYC)
var b1C=_mz(z,'view',['bind:tap',18,'class',1],[],e,s,gg)
var o2C=_oz(z,20,e,s,gg)
_(b1C,o2C)
_(aXC,b1C)
_(lWC,aXC)
_(oVC,lWC)
_(oTC,oVC)
_(hSC,oTC)
_(r,hSC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = [$gwx71_XC_6, './pages/marketing/socialSink/index/components/navBar/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = $gwx71_XC_6( './pages/marketing/socialSink/index/components/navBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxss'] = setCssToHead([".",[1],"guide-nav-bar{position:fixed;width:100vw;left:0;top:0;height:0;line-height:0;z-index:1000}\n.",[1],"guide-nav-bar-content{position:absolute;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);padding:",[0,2],";background:#ffefe0;border:",[0,2]," solid red;border-radius:",[0,32],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"guide-nav-bar-p{position:fixed;width:100vw;height:100vh;background:rgba(0,0,0,.4);top:0;left:0}\n.",[1],"guide-nav-bar-left,.",[1],"guide-nav-bar-right{width:",[0,144],";height:",[0,56],";line-height:",[0,56],";text-align:center;border-radius:",[0,28],";font-size:",[0,32],";font-family:JDZhengHT;font-weight:400;color:#685703}\n.",[1],"guide-nav-bar .",[1],"active{color:#ffec00;background:#ff0102}\n.",[1],"guide-nav-bar-pop{width:",[0,680],";height:",[0,520],";position:absolute;top:",[0,96],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/163229/16/32298/1926/6377282dE01226006/37f915391ef64392.png);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"guide-nav-bar-popc{margin-top:",[0,40],";width:",[0,600],";height:",[0,280],";background:linear-gradient(#fff7e8,#fff7e8),linear-gradient(180deg,#ff3d3d,#fff43a);border-radius:",[0,20],";box-sizing:border-box;overflow:hidden}\n.",[1],"guide-nav-bar-popc .",[1],"image{width:100%;height:100%;background-position:50%;background-repeat:no-repeat;background-size:cover}\n.",[1],"guide-nav-bar-popb{margin-top:",[0,30],";width:",[0,578],";height:",[0,100],";background:#ff3845;border-radius:",[0,50],";font-size:",[0,40],";font-family:JDZhengHT;font-weight:700;color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;position:relative}\n.",[1],"guide-nav-bar-popb-icon{position:absolute;width:",[0,120],";height:",[0,120],";top:",[0,30],";right:0;background-image:url(https://img20.360buyimg.com/img/jfs/t1/159103/19/32511/4226/6374ab12Ed245231a/a0efab44edc938e6.png);background-position:50%;background-repeat:no-repeat;background-size:contain;-webkit-animation:wobble-ver-right 2s linear infinite both;animation:wobble-ver-right 2s linear infinite both}\n.",[1],"guide-nav-bar-popl{margin-top:",[0,10],";width:100%;height:",[0,30],";font-size:",[0,24],";font-family:JDZhengHT;font-weight:400;color:#8c8c8c;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"guide-back{position:relative;width:",[0,540],";height:",[0,680],";margin-bottom:",[0,200],"}\n.",[1],"guide-back-close{position:absolute;top:",[0,-100],";right:0;width:",[0,80],";height:",[0,80],";background-image:url(https://img12.360buyimg.com/img/s180x180_jfs/t1/111931/5/13448/1748/5f21004bE45fd5545/ab5e5802bc163709.png.dpg);background-position:50%;background-repeat:no-repeat;background-size:",[0,60]," ",[0,60],"}\n.",[1],"guide-back-box{width:100%;height:100%;border-radius:",[0,24],";overflow:hidden;background-position:top;background-repeat:no-repeat;background-size:100% 100%;position:relative}\n.",[1],"guide-back-box-bottom{position:absolute;left:0;bottom:0;width:100%}\n.",[1],"guide-back-box-btns{width:100%;height:",[0,140],";-webkit-flex-direction:row;flex-direction:row}\n.",[1],"guide-back-box-btns,.",[1],"guide-back-box-left,.",[1],"guide-back-box-right{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"guide-back-box-left,.",[1],"guide-back-box-right{width:",[0,240],";height:",[0,80],";font-size:",[0,40],";font-family:JDZhengHT;font-weight:500;color:#fff;border-radius:",[0,50],";margin:0 ",[0,10],"}\n.",[1],"guide-back-box-left{background:linear-gradient(#8c8c8c,#8c8c8c)}\n.",[1],"guide-back-box-right{background:linear-gradient(135deg,#f2140c,#f2270c 69.83950099728881%,#f24d0c)}\n@-webkit-keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}@keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}",],undefined,{path:"./pages/marketing/socialSink/index/components/navBar/index.wxss"});
}$gwx71_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_7 || [];
function gz$gwx71_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'pageData']],[3,'videoUrl']])
Z([3,'loadedmetadata'])
Z([3,'video_style'])
Z([1,false])
Z(z[3])
Z([3,'videoId'])
Z([3,'contain'])
Z(z[0])
Z([a,[3,'width: 100%;height: '],[[7],[3,'lastVedioHeight']],[3,'px;']])
Z([[7],[3,'isObjectState']])
Z([3,'progress'])
Z([3,'progress_content'])
Z([3,'progress_content_pregress'])
Z([a,[3,'bottom:'],[[7],[3,'progressBottom']],[3,'%']])
Z([3,'progress_content_icon'])
Z([[7],[3,'showToast']])
Z([3,'red_toast_modal'])
Z([3,'red_toast'])
Z([3,'red_toast_top'])
Z([3,'red_toast_text'])
Z([3,'划到最后有红包'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_7=true;
var x=['./pages/marketing/socialSink/index/components/vedioComp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_7_1()
var o4C=_v()
_(r,o4C)
if(_oz(z,0,e,s,gg)){o4C.wxVkey=1
var c6C=_mz(z,'video',['autoplay',-1,'loop',-1,'muted',-1,'bindloadedmetadata',1,'class',1,'controls',2,'customCache',3,'id',4,'objectFit',5,'src',6,'style',7],[],e,s,gg)
_(o4C,c6C)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,9,e,s,gg)){f5C.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',10,e,s,gg)
var c9C=_n('view')
_rz(z,c9C,'class',11,e,s,gg)
var o0C=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',14,e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
_(o8C,c9C)
_(f5C,o8C)
var h7C=_v()
_(f5C,h7C)
if(_oz(z,15,e,s,gg)){h7C.wxVkey=1
var aBD=_n('view')
_rz(z,aBD,'class',16,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',17,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',18,e,s,gg)
_(tCD,eDD)
var bED=_n('view')
_rz(z,bED,'class',19,e,s,gg)
var oFD=_oz(z,20,e,s,gg)
_(bED,oFD)
_(tCD,bED)
_(aBD,tCD)
_(h7C,aBD)
}
h7C.wxXCkey=1
}
f5C.wxXCkey=1
}
o4C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = [$gwx71_XC_7, './pages/marketing/socialSink/index/components/vedioComp/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = $gwx71_XC_7( './pages/marketing/socialSink/index/components/vedioComp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxss'] = setCssToHead([".",[1],"progress{position:fixed;top:0;right:",[0,24],";bottom:0;-webkit-justify-content:center;justify-content:center}\n.",[1],"progress,.",[1],"progress_content{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"progress_content{position:relative;height:",[0,328],";width:",[0,16],";background:#fff;border:",[0,1]," solid red;border-radius:",[0,10],";-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"progress_content_pregress{border-radius:",[0,19],";position:absolute;top:0;bottom:100%;left:0;right:0;background:red}\n.",[1],"progress_content_icon{position:absolute;bottom:",[0,-40],";left:",[0,-100],";width:",[0,91],";height:",[0,90],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/2187/17/17924/2699/63c4f5dbF07ebcb30/e9a2d012d4279eaa.png);background-repeat:no-repeat;background-size:cover}\n.",[1],"red_toast_modal{position:fixed;top:0;left:0;bottom:0;right:0;width:100%;height:100%}\n.",[1],"red_toast{position:fixed;width:",[0,400],";height:",[0,320],";background:rgba(0,0,0,.8);border-radius:",[0,20],";top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"red_toast_top{margin-left:",[0,10],";width:",[0,220],";height:",[0,200],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/58309/40/16523/2024/63bcd2ddFa372d0d8/b0b72aa20f73084c.png);background-repeat:no-repeat;background-size:contain;background-position:50%}\n.",[1],"red_toast_text{font-size:",[0,40],";font-family:JDZhengHT;font-weight:400;color:#fff;margin-bottom:",[0,25],"}\n@-webkit-keyframes icon_animation{0%{-webkit-transform:rotate(30deg);transform:rotate(30deg)}\nto{-webkit-transform:rotate(-30deg);transform:rotate(-30deg)}\n}@keyframes icon_animation{0%{-webkit-transform:rotate(30deg);transform:rotate(30deg)}\nto{-webkit-transform:rotate(-30deg);transform:rotate(-30deg)}\n}",],undefined,{path:"./pages/marketing/socialSink/index/components/vedioComp/index.wxss"});
}$gwx71_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_8 || [];
function gz$gwx71_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'query']])
Z([[6],[[7],[3,'blessData']],[3,'retainPopUpInfo']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'requestError']]]])
Z([3,'page-bless-wrapper'])
Z([a,[3,'background-color:'],[[2,'||'],[[6],[[7],[3,'blessData']],[3,'colorValue']],[1,'#000']],[3,';']])
Z([[7],[3,'isObjectState']])
Z([[7],[3,'blessData']])
Z([3,'onChangeTpl'])
Z(z[7])
Z(z[1])
Z([3,'music-position'])
Z([[6],[[7],[3,'blessData']],[3,'musicUrl']])
Z([[6],[[7],[3,'blessData']],[3,'blessRewardInfo']])
Z(z[13])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'requestError']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'bind-layer'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_8=true;
var x=['./pages/marketing/socialSink/index/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_8_1()
var oHD=e_[x[0]].i
var hKD=_n('loading')
_rz(z,hKD,'show',0,e,s,gg)
_(r,hKD)
var oLD=_mz(z,'nav-bar',['query',1,'retainPopUpInfo',1],[],e,s,gg)
_(r,oLD)
var fID=_v()
_(r,fID)
if(_oz(z,3,e,s,gg)){fID.wxVkey=1
var cMD=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var lOD=_mz(z,'video-comp',['isObjectState',6,'pageData',1],[],e,s,gg)
_(cMD,lOD)
var aPD=_mz(z,'flot-share-btn',['bind:changeTpl',8,'pageData',1,'query',2],[],e,s,gg)
_(cMD,aPD)
var tQD=_mz(z,'music-btn',['class',11,'musicUrl',1],[],e,s,gg)
_(cMD,tQD)
var oND=_v()
_(cMD,oND)
if(_oz(z,13,e,s,gg)){oND.wxVkey=1
var eRD=_n('luck-reward')
_rz(z,eRD,'blessRewardInfo',14,e,s,gg)
_(oND,eRD)
}
oND.wxXCkey=1
oND.wxXCkey=3
_(fID,cMD)
}
var cJD=_v()
_(r,cJD)
if(_oz(z,15,e,s,gg)){cJD.wxVkey=1
var bSD=_n('error-page')
_(cJD,bSD)
}
_ai(oHD,x[1],e_,x[0],14,2)
var oTD=_v()
_(r,oTD)
var xUD=_oz(z,17,e,s,gg)
var oVD=_gd(x[0],xUD,e_,d_)
if(oVD){
var fWD=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
oTD.wxXCkey=3
oVD(fWD,fWD,oTD,gg)
gg.f=cur_globalf
}
else _w(xUD,x[0],15,14)
var cXD=_n('bind-layer')
_rz(z,cXD,'id',18,e,s,gg)
_(r,cXD)
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
cJD.wxXCkey=3
oHD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = [$gwx71_XC_8, './pages/marketing/socialSink/index/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = $gwx71_XC_8( './pages/marketing/socialSink/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/index.wxss'] = setCssToHead([".",[1],"page-bless-wrapper{width:100vw;min-height:100vh;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"music-position{position:fixed;top:",[0,200],";right:",[0,30],"}\n.",[1],"reward-position{position:absolute;bottom:0;width:100%}\n.",[1],"page-exchange-warpper{min-height:100vh}\n.",[1],"page-exchange-container,.",[1],"page-exchange-warpper{width:100vw;background:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"page-exchange-container{min-height:",[0,400],";margin-top:",[0,-70],";border-top-left-radius:",[0,20],";border-top-right-radius:",[0,20],"}\n.",[1],"page-exchange-container .",[1],"bottom-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;margin:",[0,60]," 0}\n.",[1],"page-exchange-container .",[1],"bottom-container .",[1],"bottom-tips{width:",[0,240],";height:",[0,60],";border:",[0,2]," solid #c78f5e;border-radius:",[0,30],";font-size:",[0,28],";text-align:center;line-height:",[0,60],";font-weight:400;color:#c78f5d}\n.",[1],"page-exchange-container .",[1],"bottom-container .",[1],"text-tips{line-height:",[0,24],";font-size:",[0,24],";font-weight:400;color:#cac7c2;margin-top:",[0,12],"}\n.",[1],"no-scroll{overflow:hidden;height:100vh}\n",],undefined,{path:"./pages/marketing/socialSink/index/index.wxss"});
}