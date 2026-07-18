var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('dz-async/components/call-app/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/component-share/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/footer/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/nav/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/product/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/entry/index',{"component":true,"usingComponents":{"header":"../components/header/index","nav":"../components/nav/index","product":"../components/product/index","footer":"../components/footer/index"}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/miniprogram-virtual-number/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/poi-merchants-component/index',{"component":true,"usingComponents":{},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/components/nav-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/components/nav/index',{"component":true,"usingComponents":{"navItem":"../nav-item/index"}});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/index',{"component":true,"usingComponents":{"nav":"./components/nav/index"}});__wxCodeSpace__.setStyleScope('dz-async/components/poi-merchants-component/index','dB');/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("dz-async/components/component-share/WXcanvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.WXCanvas=void 0;var t=require("../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../@babel/runtime/helpers/createClass"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;exports.WXCanvas=function(){function o(e,n){t(this,o),this.id=e,this.ctx=i.createCanvasContext(e,n),this.comp=n;var a=i.getSystemInfoSync();this.factor=a.screenWidth/750}return e(o,[{key:"toPx",value:function(t){return t*this.factor}},{key:"drawRect",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.ctx.save(),t.ctx.setFillStyle(e.color),t.ctx.fillRect(t.toPx(e.x),t.toPx(e.y),t.toPx(e.width),t.toPx(e.height)),t.ctx.restore(),i()}))}},{key:"drawText",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.ctx.save(),t.ctx.setFillStyle(e.color||"#333"),t.ctx.setFontSize(t.toPx(e.size||30)),e.font&&(t.ctx.font=e.font||""),t.ctx.fillText(e.text||"",t.toPx(e.x||0),t.toPx(e.y||0)),t.ctx.restore(),i()}))}},{key:"loadImage",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(e){if(t.indexOf("https:")>-1||t.indexOf("http:")>-1){if(0===t.indexOf("http://tmp")||0===t.indexOf("https://tmp"))return void e(t);i.downloadFile({url:t,success:function(i){i.tempFilePath?e(i.tempFilePath):(console.log("图片加载失败, tempFilePath",t,i),e(t))},fail:function(i){console.log("图片加载失败",i),e(t)}})}else e(t)}))}},{key:"drawImage",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(i){t.loadImage(e.url).then((function(o){t.ctx.save(),e.radius&&t.drawRadiusRect(t.toPx(e.x),t.toPx(e.y),t.toPx(e.width),t.toPx(e.height),t.toPx(e.radius),e.bcolor||"#ffffff"),t.ctx.drawImage(o,t.toPx(e.x||0),t.toPx(e.y||0),t.toPx(e.width),t.toPx(e.height)),t.ctx.restore(),i()}))}))}},{key:"draw",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=e.map((function(e){switch(e.type){case"text":return t.drawText(e);case"image":return t.drawImage(e);case"rect":return t.drawRect(e);default:return console.log("未声明类型type，或不支持此类型"),Promise.resolve()}}));return Promise.all(i)}},{key:"saveTempFile",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(o,n){t.ctx.draw(!0,(function(){setTimeout((function(){i.canvasToTempFilePath({x:t.toPx(e.x||0),y:t.toPx(e.y||0),width:t.toPx(e.width),height:t.toPx(e.height),destWidth:t.toPx(e.dWidth),destHeight:t.toPx(e.dheight),fileType:e.fileType?e.fileType:"jpg",quality:e.quality?e.quality:1,canvasId:t.id,success:function(t){o(t.tempFilePath)},fail:function(t){console.log(t),n(t)}},t.comp)}),400)}))}))}},{key:"saveImageToPhotos",value:function(t){return new Promise((function(e,o){i.saveImageToPhotosAlbum({filePath:t,success:function(t){e(t)},fail:function(t){o(t)}})}))}},{key:"save",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this.saveTempFile(e).then((function(e){return t.saveImageToPhotos(e)}))}},{key:"drawRadiusRect",value:function(t,e,i,o,n,a){this.ctx.beginPath(),this.ctx.moveTo(t+n,e),this.ctx.lineTo(t+i-n,e),this.ctx.arc(t+i-n,e+n,n,-.5*Math.PI,0),this.ctx.lineTo(t+i,e+o-n),this.ctx.arc(t+i-n,e+o-n,n,0,.5*Math.PI),this.ctx.lineTo(t+n,e+o),this.ctx.arc(t+n,e+o-n,n,.5*Math.PI,1*Math.PI),this.ctx.lineTo(t,e+n),this.ctx.arc(t+n,e+n,n,1*Math.PI,1.5*Math.PI),this.ctx.setStrokeStyle(a),this.ctx.stroke(),this.ctx.closePath(),this.ctx.clip()}},{key:"clearRect",value:function(t,e,i,o){this.ctx.clearRect(t,e,this.toPx(i),this.toPx(o))}}]),o}();
},{isPage:false,isComponent:false,currentFile:'dz-async/components/component-share/WXcanvas.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("dz-async/components/gnc/util/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.platformMap=exports.clientTypeMap=void 0;exports.platformMap={DP_WX_MINI:"dp_wx_mini",MT_WX_MINI:"mt_wx_mini"},exports.clientTypeMap={dp_wx_mini:100400,mt_wx_mini:200400};
},{isPage:false,isComponent:false,currentFile:'dz-async/components/gnc/util/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("dz-async/components/poi-merchants-component/lib/ModuleViewObserver.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../../@babel/runtime/helpers/createClass");exports.default=function(){function r(){var s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(this,r),this.thresholds=s.thresholds||[0],this.observeAll=s.observeAll||!1,this._observe=null,this.delay=s.delay||100}return s(r,[{key:"observe",value:function(e){var s=this,r=e.context,t=e.relativeDomId,o=e.margins,l=void 0===o?{}:o,i=e.domId,v=e.callback,n=function(){s._observe=r.createIntersectionObserver({thresholds:s.thresholds,observeAll:s.observeAll});var e=function(e){s.observeAll||s.unobserver(),v&&v(e)};t?s._observe.relativeTo(t,l).observe(i,e):s._observe.relativeToViewport(l).observe(i,e)};this.delay?setTimeout(n,this.delay):n()}},{key:"unobserver",value:function(){this._observe&&(this._observe.disconnect&&this._observe.disconnect(),this._observe=null)}}]),r}();
},{isPage:false,isComponent:false,currentFile:'dz-async/components/poi-merchants-component/lib/ModuleViewObserver.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("dz-async/components/poi-merchants-component/lib/promisify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.promisify=void 0;exports.promisify=function(e){return function(s){for(var i=arguments.length,n=new Array(i>1?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return new Promise((function(i,r){var o=Object.assign({},s,{success:function(e){s.success&&s.success(e),i(e)},fail:function(e){s.fail&&s.fail(e),r(e)}});e.apply(void 0,[o].concat(n))}))}};
},{isPage:false,isComponent:false,currentFile:'dz-async/components/poi-merchants-component/lib/promisify.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("dz-async/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'dz-async/mtpt-async-entry.js'});$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'return false'])
Z([3,'contact-modal-container'])
Z([[2,'!'],[[7],[3,'showContactModal']]])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/27c0edfc15861e77192828fbc65380cf65984.png'])
Z([3,'hideMask'])
Z([3,'close-contact-btn'])
Z([3,'https://p0.meituan.net/travelcube/3bc20c1707eedd32a174198cba0cf1e85572.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./dz-async/components/call-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var xC=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(oB,oD)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/call-app/index.wxml'] = [$gwx6_XC_0, './dz-async/components/call-app/index.wxml'];else __wxAppCode__['dz-async/components/call-app/index.wxml'] = $gwx6_XC_0( './dz-async/components/call-app/index.wxml' );
	;__wxRoute = "dz-async/components/call-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/call-app/index.js";define("dz-async/components/call-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({properties:{pgName:{type:String,value:""},pushType:{type:String,value:""},typeId:{type:String,value:"",observer:"setPathUrl"},launchAppUrl:{type:String,value:""},fromAppShare:{type:Boolean,value:!0},btnName:{type:String,value:""},otherParams:{type:Object,value:{},observer:"setPathUrl"},lch:{type:String,value:"",observer:"setPathUrl"}},data:{pathUrl:"",canGuideService:!1,showContactModal:!1},attached:function(){this.toastMsg="姿势不对哦，问下小伙伴如何参与活动吧!"},ready:function(){},methods:{callAppSuccess:function(){this.triggerEvent("callAppSuccess")},callAppError:function(){var t=this.data.canGuideService;this.triggerEvent("callAppError"),t?this.setData({showContactModal:!0}):e.showToast({title:this.toastMsg,icon:"none",duration:2e3})},openContact:function(){this.triggerEvent("openContact")},hideMask:function(){this.setData({showContactModal:!1}),this.triggerEvent("handleMaskClick")},setPathUrl:function(){var e=this.properties,a=e.pgName,r=e.pushType,s=e.otherParams,n=e.typeId,o=e.lch,i="",p=getCurrentPages(),l=p[p.length-1];i="/".concat("deal"===r?(0,t.formatUrl)(l.route,Object.assign(l.options,{pg_name:a,push_type:r,did:n,lch:o},s)):(0,t.formatUrl)(l.route,Object.assign(l.options,{pg_name:a,push_type:r,lch:o},s))),console.log("pathUrl===>",i),this.setData({pathUrl:i})}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/call-app/index.js'});require("dz-async/components/call-app/index.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'maskShow']])
Z([a,[3,'share '],[[2,'?:'],[[7],[3,'rewardRules']],[1,'rules'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'rewardRules']],[[6],[[7],[3,'rewardRules']],[3,'length']]],[[7],[3,'optionShow']]])
Z([[7],[3,'optionShow']])
Z([3,'share-option'])
Z([3,'shareToFriend'])
Z([3,'customform-button'])
Z([3,'comp_share'])
Z([3,'share'])
Z([3,'option-image'])
Z([3,'https://p0.meituan.net/codeman/c5faea63e9a27ee2fb8bafbd8eae14f98446.png@90w_90h_80q'])
Z([3,'showShareFriend'])
Z([3,'option-item'])
Z(z[9])
Z([3,'https://p1.meituan.net/codeman/ae07a99fa223b69832e9145557570f318840.png@90w_90h_80q'])
Z(z[3])
Z([[2,'!'],[[7],[3,'optionShow']]])
Z([3,'closeOption'])
Z([3,'img-cancel'])
Z([3,'https://p1.meituan.net/codeman/78fe7a99db98420cb75682cbe3f65dbe729.png@60w_60h_80q'])
Z(z[16])
Z([3,'share-friend'])
Z([3,'made-pic'])
Z([3,'widthFix'])
Z([[7],[3,'tempFilePath']])
Z([3,'save-btn-image'])
Z(z[23])
Z([3,'https://p1.meituan.net/codeman/c66d3e2d4a50abadbbc04a081edf7b36116938.png@340w_90h_80q'])
Z([[7],[3,'isOpenSetting']])
Z([[2,'!'],[[7],[3,'isOpenSetting']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./dz-async/components/component-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',4,e,s,gg)
var eN=_mz(z,'button',['bindtap',5,'class',1,'data-share',2,'openType',3],[],e,s,gg)
var bO=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(eN,bO)
_(tM,eN)
var oP=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var xQ=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oP,xQ)
_(tM,oP)
_(cI,tM)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,15,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(hG,lK)
if(_oz(z,16,e,s,gg)){lK.wxVkey=1
var oR=_mz(z,'image',['bindtap',17,'class',1,'src',2],[],e,s,gg)
_(lK,oR)
}
var aL=_v()
_(hG,aL)
if(_oz(z,20,e,s,gg)){aL.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',21,e,s,gg)
var oV=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(fS,oV)
var cW=_mz(z,'image',['class',25,'mode',1,'src',2],[],e,s,gg)
_(fS,cW)
var cT=_v()
_(fS,cT)
if(_oz(z,28,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,29,e,s,gg)){hU.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
_(aL,fS)
}
oH.wxXCkey=1
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/component-share/index.wxml'] = [$gwx6_XC_1, './dz-async/components/component-share/index.wxml'];else __wxAppCode__['dz-async/components/component-share/index.wxml'] = $gwx6_XC_1( './dz-async/components/component-share/index.wxml' );
	;__wxRoute = "dz-async/components/component-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/component-share/index.js";define("dz-async/components/component-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./WXcanvas.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({properties:{resource:{type:Array},outfile:{type:Object},maskShow:{type:Boolean,observer:function(t){t&&this.triggerEvent("showShareOption",{})}},noReload:{type:Boolean,value:!1},showShareTips:{type:Boolean,default:!1},userShareStatus:{type:Boolean,default:!1},rewardRules:{type:String,default:""}},data:{maskShow:!0,optionShow:!0,factor:null,isOpenSetting:!1,tempFilePath:""},attached:function(){},methods:{shareToFriend:function(){this.triggerEvent("shareClick",{type:"share",btn_name:"分享给好友"})},showShareFriend:function(){if(this.triggerEvent("shareClick",{type:"share",btn_name:"生成海报"}),console.log("showShareTips",this.data.showShareTips,this.data.userShareStatus),this.data.showShareTips)return this.setData({headText:"生成海报",optionShow:!1,cav:new t.WXCanvas("poi_pic",this)}),void this.triggerEvent("makeShareFriendCode",{});this.setData({headText:"生成海报",optionShow:!1,cav:new t.WXCanvas("poi_pic",this)},this.canvasInit),this.triggerEvent("showShareFriend",{})},canvasInit:function(){var t=this;if(console.log("resource------",this.data.resource),!this.data.tempFilePath||this.data.noReload||this.data.showShareTips&&this.data.userShareStatus){this.data.noReload&&this.setData({tempFilePath:""});var a=this.data.cav,i=this.data.outfile,o=i.x,n=void 0===o?0:o,s=i.y,h=void 0===s?0:s,r=i.width,c=void 0===r?750:r,d=i.height,l=void 0===d?1056:d;a.clearRect(n,h,c,l),e.showLoading({title:"生成图片中"}),a.draw(this.data.resource).catch((function(a){t.close(),e.showToast({title:"图片生成失败，请重试",icon:"none",duration:2e3}),console.log(a)})).then((function(){var e=t.data.outfile,i=e.x,o=void 0===i?0:i,n=e.y,s=void 0===n?0:n,h=e.width,r=void 0===h?750:h,c=e.height,d=void 0===c?1056:c,l=e.filetype,p=void 0===l?"jpg":l,u=e.quality,v=void 0===u?1:u;return a.saveTempFile({x:o,y:s,width:r,height:d,fileType:p,quality:v})})).then((function(a){t.setData({tempFilePath:a}),e.hideLoading()}))}},saveImage:function(){var t=this;this.triggerEvent("shareClick",{type:"savePic",btn_name:"保存图片"}),this.data.tempFilePath&&this.data.cav.saveImageToPhotos(this.data.tempFilePath).then((function(){t.triggerEvent("saveShareImg",{}),t.close(),e.showToast({title:"已经成功保存到相册，可以分享啦",icon:"none",duration:3e3})})).catch((function(){t.setData({isOpenSetting:!0}),e.showToast({title:"请打开保存相册权限后重试",icon:"none",duration:3e3})}))},openShareSet:function(t){t.detail.authSetting&&t.detail.authSetting["scope.writePhotosAlbum"]&&(this.setData({isOpenSetting:!1}),this.saveImage())},closeOption:function(){this.close("close","closeBtn")},cancelOption:function(){this.close("cancel","cancelBtn")},close:function(t,a){this.setData({maskShow:!1,optionShow:!0}),e.hideLoading(),this.triggerEvent("hideMaskShare",{type:t,btn_name:a})},goRulePage:function(){e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent("https://i.meituan.com/awp/hfe/block/95bf7e4eb77d/75163/index.html"))})}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/component-share/index.js'});require("dz-async/components/component-share/index.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'moreRedirectText']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./dz-async/components/gnc/components/footer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/footer/index.wxml'] = [$gwx6_XC_2, './dz-async/components/gnc/components/footer/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/footer/index.wxml'] = $gwx6_XC_2( './dz-async/components/gnc/components/footer/index.wxml' );
	;__wxRoute = "dz-async/components/gnc/components/footer/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/gnc/components/footer/index.js";define("dz-async/components/gnc/components/footer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{moreRedirectText:{type:String},channel:{type:String},product:{type:Object},poiid:{type:String|Number},currentNavTagId:{type:String|Number}},data:{},methods:{goToMoreProducts:function(){var t="".concat(this.data.product.moreRedirectUrl,"?poiid=").concat(this.data.poiid,"&shelfnavtagid=").concat(this.data.currentNavTagId),e={poiid:this.data.poiid,shelfnavtagid:this.data.currentNavTagId,url:t};this.triggerEvent("goToMoreProducts",e)}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/gnc/components/footer/index.js'});require("dz-async/components/gnc/components/footer/index.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([[6],[[7],[3,'navData']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./dz-async/components/gnc/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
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
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/header/index.wxml'] = [$gwx6_XC_3, './dz-async/components/gnc/components/header/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/header/index.wxml'] = $gwx6_XC_3( './dz-async/components/gnc/components/header/index.wxml' );
	;__wxRoute = "dz-async/components/gnc/components/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/gnc/components/header/index.js";define("dz-async/components/gnc/components/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{navData:{type:Object},isListPage:{type:Boolean}},data:{},methods:{},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/gnc/components/header/index.js'});require("dz-async/components/gnc/components/header/index.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'shelf-filter-nav-'],[[2,'?:'],[[2,'==='],[[7],[3,'level']],[1,1]],[1,'first'],[1,'second']]])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./dz-async/components/gnc/components/nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var o4=_mz(z,'scroll-view',['class',0,'scrollX',1],[],e,s,gg)
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/nav/index.wxml'] = [$gwx6_XC_4, './dz-async/components/gnc/components/nav/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/nav/index.wxml'] = $gwx6_XC_4( './dz-async/components/gnc/components/nav/index.wxml' );
	;__wxRoute = "dz-async/components/gnc/components/nav/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/gnc/components/nav/index.js";define("dz-async/components/gnc/components/nav/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{shelfNavTags:{type:Array},level:{type:Number},channel:{type:String},isListPage:{type:Boolean}},data:{},methods:{selectCatalog:function(e){var t=e.currentTarget.dataset.nav;this.triggerEvent("selectCatalog",t)}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/gnc/components/nav/index.js'});require("dz-async/components/gnc/components/nav/index.js");$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([[7],[3,'products']])
Z(z[0])
Z([3,'goToProductDetail'])
Z([3,'shelf-product-item-wrapper'])
Z([[7],[3,'item']])
Z([3,'product-item-pic-wrapper'])
Z([[6],[[7],[3,'item']],[3,'latestSaleDesc']])
Z([3,'icon-time'])
Z([1,'https://p1.meituan.net/ktv/2f458961-c0bb-45a7-9c59-937a1ec625fe.png@500h_500w_2e_1l'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'picDesc']],[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'productPicDesc']]])
Z([a,[3,'product-item-content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,4]],[1,'displayFour'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,2]],[1,'displayTwo'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,5]],[1,'displayFive'],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'titleDesc']],[[2,'&&'],[[6],[[7],[3,'item']],[3,'normalTags']],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'normalTags']],[3,'length']]]]]])
Z([a,[3,'product-item-subtitle-wrapper '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'dp'],[1,'']],z[11][3],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'mt']],[1,'mt'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'titleDesc']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subTitleTags']],[[6],[[6],[[7],[3,'item']],[3,'subTitleTags']],[3,'desc']]])
Z([a,[3,'product-item-price-wrapper '],z[13][2],z[11][3],z[13][4]])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'discountTags']],[[6],[[6],[[7],[3,'item']],[3,'discountTags']],[3,'desc']]])
Z([[6],[[7],[3,'item']],[3,'saleDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./dz-async/components/gnc/components/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var o6=_v()
_(r,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_mz(z,'view',['bindtap',3,'class',1,'data-product',2],[],h9,c8,gg)
var lCB=_n('view')
_rz(z,lCB,'class',6,h9,c8,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,7,h9,c8,gg)){aDB.wxVkey=1
var eFB=_mz(z,'image',['class',8,'src',1],[],h9,c8,gg)
_(aDB,eFB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,10,h9,c8,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
aDB.wxXCkey=3
tEB.wxXCkey=1
_(oBB,lCB)
var bGB=_n('view')
_rz(z,bGB,'class',11,h9,c8,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,12,h9,c8,gg)){oHB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',13,h9,c8,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,14,h9,c8,gg)){fKB.wxVkey=1
var cLB=_v()
_(fKB,cLB)
if(_oz(z,15,h9,c8,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
}
else{fKB.wxVkey=2
}
fKB.wxXCkey=1
_(oHB,oJB)
}
var hMB=_n('view')
_rz(z,hMB,'class',16,h9,c8,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,17,h9,c8,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,18,h9,c8,gg)){cOB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(bGB,hMB)
var xIB=_v()
_(bGB,xIB)
if(_oz(z,19,h9,c8,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(oBB,bGB)
_(o0,oBB)
return o0
}
o6.wxXCkey=4
_2z(z,1,f7,e,s,gg,o6,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/product/index.wxml'] = [$gwx6_XC_5, './dz-async/components/gnc/components/product/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/product/index.wxml'] = $gwx6_XC_5( './dz-async/components/gnc/components/product/index.wxml' );
	;__wxRoute = "dz-async/components/gnc/components/product/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/gnc/components/product/index.js";define("dz-async/components/gnc/components/product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{products:{type:Array},channel:{type:String},productLineCount:{type:Number},picAspectRatio:{type:Number|String}},data:{},methods:{goToProductDetail:function(t){var e=t.currentTarget.dataset.product;this.triggerEvent("goToProductDetail",e.redirectUrl)}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/gnc/components/product/index.js'});require("dz-async/components/gnc/components/product/index.js");$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollShelf'])
Z([3,'scrollToLower'])
Z([a,[3,'general-product-shelf '],[[2,'?:'],[[7],[3,'isListPage']],[1,'listpage'],[1,'']]])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([3,'50rpx'])
Z([3,'index'])
Z([[7],[3,'currentProductList']])
Z(z[6])
Z([3,'general-product-shelf-item'])
Z([[7],[3,'isListPage']])
Z([[7],[3,'navData']])
Z([a,[3,'shelf-filter-nav-wrapper '],[[2,'?:'],[[7],[3,'navBarFixed']],[1,'navBarFixed'],[1,'']]])
Z([[2,'==='],[[7],[3,'shelfNavLevel']],[1,1]])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z(z[10])
Z([1,2])
Z([[7],[3,'shelfNavTags']])
Z([3,'shelf-filter-two-level'])
Z(z[14])
Z(z[15])
Z([1,1])
Z(z[18])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentCatalog']],[3,'childNavTags']],[3,'length']],[1,2]])
Z([3,'selectSecondCatalog'])
Z(z[15])
Z(z[17])
Z([[6],[[7],[3,'currentCatalog']],[3,'childNavTags']])
Z([3,'goToProductDetail'])
Z(z[15])
Z([[7],[3,'picAspectRatio']])
Z([[6],[[7],[3,'item']],[3,'productLineCount']])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([3,'goToMoreProducts'])
Z(z[15])
Z([[7],[3,'currentNavTagId']])
Z([[6],[[7],[3,'item']],[3,'moreRedirectText']])
Z([[7],[3,'poiid']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./dz-async/components/gnc/entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var lQB=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollTop',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_n('view')
_rz(z,oXB,'class',9,bUB,eTB,gg)
var cZB=_mz(z,'header',['isListPage',10,'navData',1],[],bUB,eTB,gg)
_(oXB,cZB)
var h1B=_n('view')
_rz(z,h1B,'class',12,bUB,eTB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,13,bUB,eTB,gg)){o2B.wxVkey=1
var c3B=_mz(z,'nav',['bind:selectCatalog',14,'channel',1,'isListPage',2,'level',3,'shelfNavTags',4],[],bUB,eTB,gg)
_(o2B,c3B)
}
else{o2B.wxVkey=2
var o4B=_n('view')
_rz(z,o4B,'class',19,bUB,eTB,gg)
var a6B=_mz(z,'nav',['bind:selectCatalog',20,'channel',1,'level',2,'shelfNavTags',3],[],bUB,eTB,gg)
_(o4B,a6B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,24,bUB,eTB,gg)){l5B.wxVkey=1
var t7B=_mz(z,'nav',['bind:selectCatalog',25,'channel',1,'level',2,'shelfNavTags',3],[],bUB,eTB,gg)
_(l5B,t7B)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
_(o2B,o4B)
}
o2B.wxXCkey=1
o2B.wxXCkey=3
o2B.wxXCkey=3
_(oXB,h1B)
var e8B=_mz(z,'product',['bind:goToProductDetail',29,'channel',1,'picAspectRatio',2,'productLineCount',3,'products',4],[],bUB,eTB,gg)
_(oXB,e8B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,34,bUB,eTB,gg)){fYB.wxVkey=1
var b9B=_mz(z,'footer',['bind:goToMoreProducts',35,'channel',1,'currentNavTagId',2,'moreRedirectText',3,'poiid',4,'product',5],[],bUB,eTB,gg)
_(fYB,b9B)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=4
_2z(z,7,tSB,e,s,gg,aRB,'item','index','index')
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/entry/index.wxml'] = [$gwx6_XC_6, './dz-async/components/gnc/entry/index.wxml'];else __wxAppCode__['dz-async/components/gnc/entry/index.wxml'] = $gwx6_XC_6( './dz-async/components/gnc/entry/index.wxml' );
	;__wxRoute = "dz-async/components/gnc/entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/gnc/entry/index.js";define("dz-async/components/gnc/entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../util/constant.js"),a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({properties:{poiid:{type:Number|String},shelfnavtagid:{type:Number|String},cityid:{type:Number|String},lng:{type:Number|String},lat:{type:Number|String},isListPage:{type:Boolean,default:!1},channel:{type:String,default:"dp"},env:{type:String,default:"prod"}},data:{clienttype:"",pageno:1,pagesize:20,totalPage:"",shelfNavTags:[],shelfNavLevel:"",currentProductList:[],navData:"",shelfcomponentid:"",currentCatalog:{},currentNavTagId:"",navBarFixed:!1,topNum:0,picAspectRatio:"",navApi:"",productApi:"",lazyLoadDone:!0},methods:{fetchShelfNav:function(){var t=this;this.data.poiid&&a.request({url:t.data.navApi,data:{poiid:this.data.poiid,cityid:this.data.cityid,lng:this.data.lng||"",lat:this.data.lat||"",h5clienttype:this.data.clienttype},success:function(a){if(a&&a.data&&a.data.shelfNavComponents&&a.data.shelfNavComponents.length){var e=a.data.shelfNavComponents[0];if(e.shelfNavComponent&&e.shelfNavComponent.shelfNavTags&&e.shelfNavComponent.shelfNavTags.length){var n=e.shelfComponentId,i=e.shelfNavComponent.shelfNavTags,s=e.shelfNavComponent.shelfNavStyles.length;1===s?t.triggerEvent("lxFirstNavMv"):(t.triggerEvent("lxFirstNavMv"),t.triggerEvent("lxSecondNavMv")),i[0].selected=!0,i[0].childNavTags&&(i[0].childNavTags[0].selected=!0),t.setData({navData:e,shelfcomponentid:n,shelfNavTags:i,shelfNavLevel:s}),t.initSetCurrentCatalog(),t.getProductByCurrentTag()}}}})},fetchShelfProduct:function(t){this.fetchShelfProductByParams(t,this.getProductRes.bind(this))},getProductRes:function(t){var a=this;t.productComponents.map((function(t){a.setData({totalPage:t.totalPage,picAspectRatio:t.picAspectRatio}),a.data.isListPage||(t.products=t.products&&t.products.slice(0,t.displayThreshold)),t.products.map((function(t){a.handleTag(t),t.titleDesc||a.showTagByLength(t)}));var e=t.products.map((function(t){return t.productId}));a.triggerEvent("lXAnalytics",e),a.handleLineCount(t.products)})),a.setData({currentProductList:t&&t.productComponents})},fetchShelfProductByParams:function(t,e){a.request({url:this.data.productApi,data:{poiid:this.data.poiid,cityid:this.data.cityid,shelfcomponentid:this.data.shelfcomponentid,lng:this.data.lng||"",lat:this.data.lat||"",pageno:this.data.pageno,pagesize:this.data.isListPage?this.data.pagesize:"",h5clienttype:this.data.clienttype,shelfnavtagid:t,ispoiview:!this.data.isListPage},success:function(t){e(t.data)}})},getClientTypeByChannel:function(){"dp"===this.data.channel?this.setData({clienttype:t.clientTypeMap[t.platformMap.DP_WX_MINI]}):this.setData({clienttype:t.clientTypeMap[t.platformMap.MT_WX_MINI]})},getApiByChannelEnv:function(){var t={beta:"https://mapi.51ping.com",prod:"https://mapi.dianping.com"},a={beta:"https://test.i.meituan.com",prod:"https://i.meituan.com"},e="/general/platform/dztg/poipaginationshelfnav.json",n="/general/platform/dztg/poipaginationshelfproduct.json";"dp"===this.data.channel&&"beta"===this.data.env?(e=t.beta+e,n=t.beta+n):"dp"===this.data.channel&&"prod"===this.data.env?(e=t.prod+e,n=t.prod+n):"mt"===this.data.channel&&"beta"===this.data.env?(e=a.beta+e,n=a.beta+n):(e=a.prod+e,n=a.prod+n),this.setData({navApi:e,productApi:n})},initSetCurrentCatalog:function(){var t,a=this,e=a.data.shelfNavTags.findIndex((function(t){return t.navTagId==a.data.shelfnavtagid}));-1===e&&(e=a.data.shelfNavTags.findIndex((function(t){return t.childNavTags&&t.childNavTags.find((function(t){return t.navTagId==a.data.shelfnavtagid}))})),a.data.shelfNavTags.forEach((function(e){var n=e.childNavTags&&e.childNavTags.findIndex((function(t){return t.navTagId==a.data.shelfnavtagid}));-1!==n&&(t=n)}))),-1!==e&&e||(e=0),-1!==t&&t||(t=0),a.setData({currentCatalog:{navTagId:a.data.shelfNavTags[e]&&a.data.shelfNavTags[e].navTagId,childNavTags:a.data.shelfNavTags[e]&&a.data.shelfNavTags[e].childNavTags}}),a.data.shelfNavTags[e]&&(a.data.shelfNavTags[e].selected=!0),a.data.shelfNavTags[e].childNavTags&&a.data.shelfNavTags[e].childNavTags[t]&&(a.data.shelfNavTags[e].childNavTags[t].selected=!0)},getProductByCurrentTag:function(){this.setData({pageno:1});var t=this.data.currentCatalog.childNavTags?this.data.currentCatalog.childNavTags.find((function(t){return!0===t.selected})).navTagId:this.data.currentCatalog.navTagId;this.setData({currentNavTagId:t}),this.fetchShelfProduct(t)},handleTag:function(t){t.normalTags=t.productTags&&t.productTags.filter((function(t){return 1===t.type})),t.discountTags=t.productTags&&t.productTags.find((function(t){return 2===t.type})),t.TitleTags=t.productTags&&t.productTags.find((function(t){return 3===t.type})),t.subTitleTags=t.productTags&&t.productTags.find((function(t){return 4===t.type}))},showTagByLength:function(t){var a=[];t.normalTags&&t.normalTags.forEach((function(e){a.push(e.desc),a.join("").length>11&&(t.normalTags=t.normalTags&&t.normalTags.slice(0,a.length>=3?2:a.length))}))},handleLineCount:function(t){for(var a=0;a<t.length;a++){if(!t[2*a]||!t[2*a+1])return;var e=t[2*a].productLineCount>t[2*a+1].productLineCount?t[2*a].productLineCount:t[2*a+1].productLineCount;t[2*a].productLineCount=t[2*a+1].productLineCount=e}},lazyLoadProducts:function(){var t=this.data.pageno+1;if(!(t>this.data.totalPage)&&this.data.isListPage){this.setData({pageno:t,lazyLoadDone:!1});var a=this.data.currentCatalog.childNavTags?this.data.currentCatalog.childNavTags.find((function(t){return!0===t.selected})).navTagId:this.data.currentCatalog.navTagId;this.fetchShelfProductByParams(a,this.lazyLoadGetProducts.bind(this))}},lazyLoadGetProducts:function(t){var a=this,e=t.productComponents;e.map((function(t){t.products.map((function(t){a.handleTag(t),t.titleDesc||a.showTagByLength(t)})),a.handleLineCount(t.products)}));var n=this.data.currentProductList;n.map((function(t,a){t.products=t.products.concat(e[a].products)})),this.setData({currentProductList:n,lazyLoadDone:!0})},scrollShelf:function(t){this.data.isListPage&&(t.detail.scrollTop>49?this.setData({navBarFixed:!0}):this.setData({navBarFixed:!1}))},scrollToLower:function(){this.data.lazyLoadDone&&this.lazyLoadProducts()},selectFirstCatalog:function(t){this.goTop();var a=t.detail.navTagId;this.setCurrentCatalog(this.data.shelfNavTags,a),this.setSelectedStatus(this.data.shelfNavTags,a),this.setCurrentCatalogSelectedStatus(),this.getProductByCurrentTag(),this.triggerEvent("lxFirstNav")},selectSecondCatalog:function(t){this.goTop();var a=t.detail.navTagId;this.setCurrentCatalogSelectedStatus(a),this.getProductByCurrentTag(),this.triggerEvent("lxSecondNav")},setCurrentCatalog:function(t,a){var e={navTagId:a,childNavTags:this.getChildNavTagsById(t,a)};this.setData({currentCatalog:e})},getChildNavTagsById:function(t,a){return t.find((function(t){return t.navTagId===a})).childNavTags},setSelectedStatus:function(t,a){if(t&&t.length){a||(a=t[0].navTagId);var e=this.findNavIndexById(t,a);this.emptySelectedStatus(t),t[e].selected=!0,this.setData({shelfNavTags:t})}},setCurrentCatalogSelectedStatus:function(t){var a=this.data.currentCatalog;if(a.childNavTags&&a.childNavTags.length){t||(t=a.childNavTags[0].navTagId);var e=this.findNavIndexById(a.childNavTags,t);this.emptySelectedStatus(a.childNavTags),a.childNavTags[e].selected=!0,this.setData({currentCatalog:a})}},findNavIndexById:function(t,a){return t.findIndex((function(t){return t.navTagId===a}))},emptySelectedStatus:function(t){t&&t.map((function(t){return t.selected=!1}))},goTop:function(){this.setData({topNum:0})},goToProductDetail:function(t){this.triggerEvent("goToProductDetail",t.detail)},goToMoreProducts:function(t){this.triggerEvent("goToMoreProducts",t.detail)}},ready:function(){this.getClientTypeByChannel(),this.getApiByChannelEnv(),this.fetchShelfNav()}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/gnc/entry/index.js'});require("dz-async/components/gnc/entry/index.js");$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'close'])
Z([3,'true'])
Z([3,'virtual-phone-full'])
Z([[7],[3,'modelShow']])
Z([1,false])
Z([a,[3,'virtual-phone-model '],[[2,'?:'],[[7],[3,'modelShowStyle']],[1,'animate__fadeInUp'],[1,'animate__fadeOutDown']],[3,'  '],[[2,'?:'],[[2,'==='],[[7],[3,'platform']],[1,'meituan']],[1,'meituan'],[1,'']]])
Z(z[1])
Z([a,[3,'virtual-phone-close-icon  '],z[6][4]])
Z([3,'https://p0.meituan.net/ingee/d1de7c67ddf4e9021e9f11a49faa010a975.png'])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'edit'])
Z([3,'virtual-phone-number-edit'])
Z([3,'https://p0.meituan.net/scarlett/30b5f2eb72bd324bf4fabe065ab2ea7a1359.png'])
Z([[7],[3,'isEdit']])
Z([[7],[3,'promptUnderUserPhone']])
Z([[2,'&&'],[[7],[3,'remark']],[[2,'>'],[[6],[[7],[3,'remark']],[3,'length']],[1,0]]])
Z([[7],[3,'hasBackupPhone']])
Z([[7],[3,'messageShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./dz-async/components/miniprogram-virtual-number/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var xAC=_v()
_(r,xAC)
if(_oz(z,0,e,s,gg)){xAC.wxVkey=1
var oBC=_mz(z,'view',['catchtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,4,e,s,gg)){fCC.wxVkey=1
var hEC=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var tKC=_mz(z,'image',['catchtap',7,'class',1,'src',2],[],e,s,gg)
_(hEC,tKC)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,10,e,s,gg)){oFC.wxVkey=1
var eLC=_mz(z,'image',['catchtap',11,'class',1,'src',2],[],e,s,gg)
_(oFC,eLC)
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,14,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(hEC,oHC)
if(_oz(z,15,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(hEC,lIC)
if(_oz(z,16,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(hEC,aJC)
if(_oz(z,17,e,s,gg)){aJC.wxVkey=1
}
oFC.wxXCkey=1
oFC.wxXCkey=3
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(fCC,hEC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,18,e,s,gg)){cDC.wxVkey=1
}
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/miniprogram-virtual-number/index.wxml'] = [$gwx6_XC_7, './dz-async/components/miniprogram-virtual-number/index.wxml'];else __wxAppCode__['dz-async/components/miniprogram-virtual-number/index.wxml'] = $gwx6_XC_7( './dz-async/components/miniprogram-virtual-number/index.wxml' );
	;__wxRoute = "dz-async/components/miniprogram-virtual-number/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/miniprogram-virtual-number/index.js";define("dz-async/components/miniprogram-virtual-number/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t};Component({behaviors:[],properties:{wechatFingerprint:{type:String},dealid:{type:Number},cityid:{type:Number},shopid:{type:String},shopidEncrypt:{type:String},shopuuidEncrypt:{type:String},shopuuid:{type:String},sourcecode:{type:String},biztag:{type:String},orderstatus:{type:String},orderid:{type:String},env:{type:String},platform:{type:String},swimlane:{type:String},token:{type:String}},data:{scenetype:1,messageShow:!1,messageShowStyle:!1,modelShow:!1,modelShowStyle:!1,isShow:!1,isEdit:!1,isValidate:!1,phonenumber:"",subTitle:"将使用该号码进行加密呼出",btnText:"立即呼叫",remark:[],title:"号码保护",hasBackupPhone:!1,shopBackupPhonePromptVO:{},userPhoneEmptyPrompt:""},ready:function(){this.getVirtualPhoneNumber()},moved:function(){},detached:function(){},observers:{phonenumber:function(t){this.setData({isValidate:/^1(3|4|5|6|7|8|9)\d{9}$/.test(t)})}},methods:{_reqwest:function(a){var i=this,n=a.url,o=a.data,s=a.method;return new Promise((function(a,r){var d="dianping";"meituan"===i.data.platform&&(d="meituan");var h={url:n,data:o,header:{token:i.data.token,isMicroMessenger:"true",appName:d},method:s};i.data.swimlane&&(h.header["x-gw-mock"]="true",h.header.swimlane=i.data.swimlane),t.request(e({success:function(t){var e=t.statusCode,i=t.data;200===e?a(i):r({code:e,msg:"Server Exception"})},fail:function(){r({code:404,msg:"WeiXin/Network Exception"})}},h))}))},_getDomain:function(){var t="beta";"prod"===this.data.env&&(t="prod");var e="dianping";return"meituan"===this.data.platform&&(e="meituan"),{prod:{dianping:"mapi.dianping.com",meituan:"mapi.meituan.com"},beta:{dianping:"mapi.51ping.com",meituan:"beta.mapi.meituan.com"}}[t][e]},getVirtualPhoneNumber:function(){var t=this;try{this._reqwest({url:"https://".concat(this._getDomain(),"/dzgm/vn/checkvirtualnumber.bin"),data:{scenetype:this.data.scenetype,shopid:this.data.shopid,shopidEncrypt:this.data.shopidEncrypt||"",shopuuidEncrypt:this.data.shopuuidEncrypt||"",shopuuid:this.data.shopuuid,sourcecode:this.data.sourcecode},method:"get"}).then((function(e){if(e.data&&e.data.useVirtualNumber){var a=e.data.virtualNumberDialPopUpVO,i=a.userPhone,n=a.subTitle,o=a.btnText,s=a.remark,r=a.title,d=a.shopBackupPhonePromptVO,h=void 0===d?{}:d,u=a.hasBackupPhone,c=void 0!==u&&u,p=a.userPhoneEmptyPrompt,m=void 0===p?"":p,l=a.promptUnderUserPhone,g=void 0===l?"请确保使用该号码进行呼叫":l,y={isShow:!0,modelShow:!0,modelShowStyle:!0,phonenumber:i,isValidate:/^1(3|4|5|6|7|8|9)\d{9}$/.test(i),subTitle:n,btnText:o,remark:s||[],title:r,hasBackupPhone:c,shopBackupPhonePromptVO:h||{},userPhoneEmptyPrompt:m,promptUnderUserPhone:g};t.setData(y)}else t.continue()})).catch((function(){t.continue()}))}catch(t){this.continue()}},getRiskManagementParams:function(){var t=this.data;return{wechatFingerprint:t.wechatFingerprint,cityid:t.cityid,dealid:t.dealid}},checkRiskManagement:function(t){return t.code&&502===t.code},dialNormalNumber:function(){this.callback(0)},dialBackupNumber:function(){this.callback(1)},callback:function(a){var i=this;this.data.isValidate?this._reqwest({url:"https://".concat(this._getDomain(),"/dzgm/vn/getvirtualnumber.bin"),data:e({scenetype:this.data.scenetype,shopid:this.data.shopid,shopidEncrypt:this.data.shopidEncrypt||"",shopuuidEncrypt:this.data.shopuuidEncrypt||"",shopuuid:this.data.shopuuid,sourcecode:this.data.sourcecode,userphone:this.data.phonenumber,biztag:this.data.biztag,orderstatus:this.data.orderstatus,orderid:this.data.orderid,shopphoneindex:a},this.getRiskManagementParams()),method:"POST"}).then((function(e){e.success?(i.close(),i.triggerEvent("resolve",e.data.virtualNumber,{})):i.checkRiskManagement(e)?t.showToast({title:e.message,duration:2e3,icon:"none"}):i.setData({modelShow:!1,modelShowStyle:!1,messageShow:!0,messageShowStyle:!0})})).catch((function(){i.setData({modelShow:!1,modelShowStyle:!1,messageShow:!0,messageShowStyle:!0})})):t.showToast({title:"请输入正确的11位手机号码",duration:1500,icon:"none"})},close:function(){var t=this;this.setData({modelShowStyle:!1,messageShowStyle:!1});var e=setTimeout((function(){t.setData({modelShow:!1,messageShow:!1,isShow:!1}),t.triggerEvent("close",!1,{}),clearTimeout(e)}),400)},edit:function(){this.setData({isEdit:!0})},continue:function(){this.close(),this.triggerEvent("reject",!1,{})}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/miniprogram-virtual-number/index.js'});require("dz-async/components/miniprogram-virtual-number/index.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'dz-async/components/poi-merchants-component/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,f=(C,T)=>{C||K||Z(U.moduleConfig,"title")?T(Y(X(D.moduleConfig).title)):T()},g=(C,T)=>{C||K||Z(U.moduleConfig,"subTitle")?T(Y(X(D.moduleConfig).subTitle)):T()},h=(C)=>{},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"head-title")},f);E("view",{},(N,C)=>{if(C)L(N,"head-right")},g);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p1.meituan.net/travelcube/3c9f440eff75d08284bc0f92bdbc277a625.png")},h)},j=(C,k,l,m,n,o,T,E)=>{var q=(C)=>{},r=(C,T)=>{C||K||Z(m,"name")?T(Y(X(k).name)):T()},p=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"image-icon");if(C||K||!!(Z(m,"width")||Z(m,"height"))||undefined)R.y(N,"width: "+Y(X(k).width)+"rpx; height: "+Y(X(k).height)+"rpx;");if(C||K||Z(m,"icon"))O(N,"src",X(k).icon);if(C)O(N,"mode","aspectFit")},q);E("view",{},(N,C)=>{if(C)L(N,"image-name")},r)};E("view",{},(N,C)=>{if(C)L(N,"image-item")},p)},i=(C,T,E,B,F)=>{F(X(D.moduleConfig).imageList,"name",U?Z(U.moduleConfig,"imageList"):undefined,[0,"moduleConfig","imageList"],j)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"head-view")},e);E("view",{},(N,C)=>{if(C)L(N,"image-wrap")},i)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"card-box poi-merchants-component");if(C||K||!!U.margin||undefined)R.y(N,"margin: "+Y(D.margin)+";");if(C)O(N,"bindtap","onClick")},d)}},a=(C,T,E,B)=>{b=D.show&&D.moduleConfig?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "dz-async/components/poi-merchants-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/components/poi-merchants-component/index.js";define("dz-async/components/poi-merchants-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=t(require("./lib/ModuleViewObserver.js")),p=require("./lib/promisify.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({properties:{shopOptions:{type:Object},margin:{type:String,value:"0"},isMT:{type:Boolean,value:!0},scene:{type:String,value:"catering_dianping"}},data:{show:!1,moduleConfig:null},ready:function(){this.lx=this.data.isMT?getApp().lx:getApp().induction.LX,this.lxData={poi_id:this.data.shopOptions.shopUuid||this.data.shopOptions.shopId,type:1,biz_id:"catering_mt_wx_mp"===this.data.scene?1:"daozong_mt_wx_mp"===this.data.scene?2:""},this.fetchData()},methods:{getUserInfo:function(){var e=getApp();return this.data.isMT?e.getAuthInfo():e.bridge.getUserAsync()},fetchData:(e=n(a().mark((function e(){var t,n,d,u,c,l,h,m,_,f=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:if(t=e.sent,n=t.token){e.next=6;break}return e.abrupt("return");case 6:return d=this.data.isMT,u={url:"https://mapi.dianping.com/pdc/kp/is_valid_kp_user",data:{scene:this.data.scene,platform:d?"MEITUAN":"DIANPING"},header:{"pragma-token":n,Cookie:"dper=".concat(n,";")}},c=d?(0,p.promisify)(o.request):getApp().bridge.request,e.next=11,Promise.all([c(i(i({},u),{},{url:"https://mapi.dianping.com/pdc/kp/is_valid_kp_user"})),c(i(i({},u),{},{url:"https://pdc.meituan.com/fe/merchantsettle/wxapp/poiComponentConfig"}))]);case 11:l=e.sent,h=r(l,2),m=h[0],_=h[1],m&&m.data&&_&&_.data&&this.setData({show:!!m.data.result,moduleConfig:_.data.data},(function(){(new s.default).observe({context:f,domId:".poi-merchants-component",callback:function(){f.lx.moduleView("b_pdc_v2k3_merchant_claim_mv",f.lxData)}})}));case 16:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),onClick:function(){this.lx.moduleClick("b_pdc_v2k3_merchant_claim_mc",this.lxData),o.navigateToMiniProgram({appId:"wx002118eeae7d1ac8",path:"/pages/business/index/index?mark=".concat(this.data.isMT?"mtdz_shopinfo_dibu":"dpdz_shopinfo_dibu"),envVersion:"release"})}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/components/poi-merchants-component/index.js'});require("dz-async/components/poi-merchants-component/index.js");$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'shelf-filter-nav-'],[[2,'?:'],[[2,'==='],[[7],[3,'level']],[1,1]],[1,'first'],[1,'second']]])
Z([[7],[3,'tabScrollLeft']])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./dz-async/wedding-product-shelf/components/nav-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var oNC=_mz(z,'scroll-view',['scrollWithAnimation',-1,'class',0,'scrollLeft',1,'scrollX',1],[],e,s,gg)
_(r,oNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/components/nav-item/index.wxml'] = [$gwx6_XC_8, './dz-async/wedding-product-shelf/components/nav-item/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/components/nav-item/index.wxml'] = $gwx6_XC_8( './dz-async/wedding-product-shelf/components/nav-item/index.wxml' );
	;__wxRoute = "dz-async/wedding-product-shelf/components/nav-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/wedding-product-shelf/components/nav-item/index.js";define("dz-async/wedding-product-shelf/components/nav-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({properties:{shelfNavTags:{type:Array,observer:"changeNavTags"},level:{type:Number,value:1},channel:{type:String,value:"mt"}},data:{activeTab:"",tabScrollLeft:0,windowWidth:t.getSystemInfoSync().windowWidth},methods:{changeNavTags:function(t){t&&t.length&&this.setData({activeTab:t[0].filterBtnId})},selectNav:function(t){var e=t.currentTarget.dataset.nav,a=t.detail.x,i=t.currentTarget.offsetLeft+a-this.data.windowWidth/2-30;i>t.currentTarget.offsetLeft&&(i=i-this.data.windowWidth/2-30),this.setData({activeTab:e.filterBtnId,tabScrollLeft:i||0}),this.triggerEvent("selectNav",t)}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/wedding-product-shelf/components/nav-item/index.js'});require("dz-async/wedding-product-shelf/components/nav-item/index.js");$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasSecondaryNav']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'primaryNavTags']],[[6],[[7],[3,'primaryNavTags']],[3,'length']]],[[2,'>'],[[6],[[7],[3,'primaryNavTags']],[3,'length']],[1,2]]])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z([1,1])
Z([[7],[3,'primaryNavTags']])
Z([3,'secondaryNavTags \x26\x26 secondaryNavTags.length \x26\x26 secondaryNavTags.length \x3e 2'])
Z([3,'selectSecondCatalog'])
Z(z[3])
Z([1,2])
Z([[7],[3,'secondaryNavTags']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./dz-async/wedding-product-shelf/components/nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var oPC=_n('view')
var fQC=_v()
_(oPC,fQC)
if(_oz(z,0,e,s,gg)){fQC.wxVkey=1
var cRC=_n('view')
var hSC=_v()
_(cRC,hSC)
if(_oz(z,1,e,s,gg)){hSC.wxVkey=1
var cUC=_mz(z,'navItem',['bind:selectNav',2,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(hSC,cUC)
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,6,e,s,gg)){oTC.wxVkey=1
var oVC=_mz(z,'navItem',['bind:selectNav',7,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(oTC,oVC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
oTC.wxXCkey=1
oTC.wxXCkey=3
_(fQC,cRC)
}
else{fQC.wxVkey=2
var lWC=_v()
_(fQC,lWC)
if(_oz(z,11,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'navItem',['bind:selectNav',12,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(lWC,aXC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
}
fQC.wxXCkey=1
fQC.wxXCkey=3
fQC.wxXCkey=3
_(r,oPC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/components/nav/index.wxml'] = [$gwx6_XC_9, './dz-async/wedding-product-shelf/components/nav/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/components/nav/index.wxml'] = $gwx6_XC_9( './dz-async/wedding-product-shelf/components/nav/index.wxml' );
	;__wxRoute = "dz-async/wedding-product-shelf/components/nav/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/wedding-product-shelf/components/nav/index.js";define("dz-async/wedding-product-shelf/components/nav/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{poi:{type:String,value:""},tabList:{type:Array,observer:"changeTabList"},channel:{type:String,value:"mt"},lx:{type:Function}},data:{hasSecondaryNav:!1,primaryNavTags:[],secondaryNavTags:[]},ready:function(){},methods:{changeTabList:function(a){var t=0!==a.filter((function(a){return a.children&&a.children.length})).length;this.setData({hasSecondaryNav:t,primaryNavTags:a,secondaryNavTags:a&&a[0]&&a[0].children||[]}),this.lxFirstNavMv(),t&&this.lxSecondNavMv()},selectFirstCatalog:function(a){this.selectNav(a,1),this.lxFirstNav()},selectSecondCatalog:function(a){this.selectNav(a,2),this.lxSecondNav()},selectNav:function(a,t){var i=a.detail.currentTarget.dataset.nav,e=void 0===i?{}:i,n=e.filterBtnId,r=this.data,s=r.hasSecondaryNav,c=r.primaryNavTags;if(s&&1===t){var o=(void 0===c?[]:c).filter((function(a){return a.filterBtnId===n})),d=this.data.secondaryNavTags;d=o&&o[0].children||[],this.setData({secondaryNavTags:d})}this.triggerEvent("changeTab",e)},lxSecondNav:function(){var a=this.data.lx;a&&a.moduleClick("b_gc_pledvfxr_mc",{poi_id:this.data.poi||""})},lxFirstNav:function(){var a=this.data.lx;a&&a.moduleClick("b_gc_5pwpfupz_mc",{poi_id:this.data.poi||""})},lxFirstNavMv:function(){var a=this.data.lx;a&&a.moduleView("b_gc_5pwpfupz_mv",{poi_id:this.data.poi||""})},lxSecondNavMv:function(){var a=this.data.lx;a&&a.moduleView("b_gc_pledvfxr_mv",{poi_id:this.data.poi||""})}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/wedding-product-shelf/components/nav/index.js'});require("dz-async/wedding-product-shelf/components/nav/index.js");$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModule']])
Z([3,'wedding-product-shelf-info'])
Z([3,'wedding-product-shelf-main'])
Z([[2,'&&'],[[7],[3,'tabList']],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([3,'changeTab'])
Z([[7],[3,'channel']])
Z([[7],[3,'lx']])
Z([[7],[3,'poi']])
Z([[7],[3,'tabList']])
Z([[7],[3,'goodsList']])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([3,'shelves-item'])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([3,'itemTap'])
Z([[6],[[7],[3,'item']],[3,'_activePic']])
Z([3,'shelves-tag-img'])
Z([3,'heightFix'])
Z(z[15])
Z([3,'shelves-detail-wrap'])
Z([[6],[[7],[3,'item']],[3,'preTitleTag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'productTags']],[[6],[[6],[[7],[3,'item']],[3,'productTags']],[3,'length']]])
Z([3,'shelves-price-box'])
Z([[6],[[7],[3,'item']],[3,'salePrice']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'promo']],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]]],[[6],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[3,'name']]])
Z([3,'shelves-sale-box'])
Z([[6],[[7],[3,'item']],[3,'sale']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'purchase']],[[6],[[6],[[7],[3,'item']],[3,'purchase']],[3,'text']]])
Z([[7],[3,'hasMore']])
Z([3,'to-more-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'https://p1.meituan.net/ktv/19eb5a07-0163-43a9-8b22-602ba992087c.png@500h_500w_2e_1l'],[1,'https://p1.meituan.net/ktv/d5709be4-df65-4f94-bed6-6e692c9588e9.png@500h_500w_2e_1l']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./dz-async/wedding-product-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var eZC=_v()
_(r,eZC)
if(_oz(z,0,e,s,gg)){eZC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',1,e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
var f5C=_mz(z,'nav',['bind:changeTab',4,'channel',1,'lx',2,'poi',3,'tabList',4],[],e,s,gg)
_(o4C,f5C)
}
var c6C=_v()
_(x3C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'view',['class',11,'data-id',1,'data-url',2,'ontap',3],[],c9C,o8C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,15,c9C,o8C,gg)){tCD.wxVkey=1
var eDD=_mz(z,'image',['class',16,'mode',1,'src',2],[],c9C,o8C,gg)
_(tCD,eDD)
}
var bED=_n('view')
_rz(z,bED,'class',19,c9C,o8C,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,20,c9C,o8C,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,21,c9C,o8C,gg)){xGD.wxVkey=1
}
var oHD=_n('view')
_rz(z,oHD,'class',22,c9C,o8C,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,23,c9C,o8C,gg)){fID.wxVkey=1
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,24,c9C,o8C,gg)){cJD.wxVkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
_(bED,oHD)
var hKD=_n('view')
_rz(z,hKD,'class',25,c9C,o8C,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,26,c9C,o8C,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,27,c9C,o8C,gg)){cMD.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(bED,hKD)
oFD.wxXCkey=1
xGD.wxXCkey=1
_(aBD,bED)
tCD.wxXCkey=1
tCD.wxXCkey=3
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=4
_2z(z,9,h7C,e,s,gg,c6C,'item','index','{{item.itemId}}')
o4C.wxXCkey=1
o4C.wxXCkey=3
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,28,e,s,gg)){o2C.wxVkey=1
var oND=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(o2C,oND)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
_(eZC,b1C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/index.wxml'] = [$gwx6_XC_10, './dz-async/wedding-product-shelf/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/index.wxml'] = $gwx6_XC_10( './dz-async/wedding-product-shelf/index.wxml' );
	;__wxRoute = "dz-async/wedding-product-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="dz-async/wedding-product-shelf/index.js";define("dz-async/wedding-product-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),r=require("../../npm/@mtfe/mt-weapp-city/index.js"),i=require("../../utils/cat.js"),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,a=o,s=getApp(),n=require("../../utils/lx.js"),d="/api/dzviewscene/productshelf/dzproductshelf",c="/api/dzviewscene/productshelf/dzshelfproducts";Component({properties:{poi:{type:String|Number,observer:"shopOptionsChange"},shopidEncrypt:{type:String,default:""}},data:{windowWidth:o.getSystemInfoSync().windowWidth,tabScrollLeft:0,cityId:1,shopId:0,title:"精选团购",tabList:[],goodsList:[],totalCount:0,hasMore:!1,cardListUrl:"",showModule:!1,Observer:null,channel:"mt",tags:[]},detached:function(){this.data.Observer&&this.data.Observer.disconnect()},methods:{changeTab:function(t){var e=t.detail;this.getGoodList(e.filterBtnId,e.title&&e.title.text||"")},getTabList:function(r){var o=this;return(0,e.request)({url:this.getDomain()+d,data:r}).then((function(e){if(e&&e.data&&200==e.data.code){var r=e.data.msg&&e.data.msg.shelfComponent,a=r.filter&&r.filter.filterBtns||[],s=r.filterIdAndProductAreas&&r.filterIdAndProductAreas[0]&&r.filterIdAndProductAreas[0].productAreas&&r.filterIdAndProductAreas[0].productAreas[0]&&r.filterIdAndProductAreas[0].productAreas[0]||[],n=r.mainTitle;if(a.length&&o.setData({tabList:a,showModule:!0,title:n&&n.title||o.data.title,tags:n&&n.tags}),s&&s.itemArea&&s.itemArea.productItems&&s.itemArea.productItems.length){var d=s.itemArea.productItems.map((function(e){var r=o.getTags(e);return t(t({},e),r)}));o.setData({goodsList:d,totalCount:s.more&&s.more.text,hasMore:s.more&&s.more.jumpUrl,cardListUrl:s.more&&s.more.jumpUrl}),o.intersectionObserver()}}else o.setData({showModule:!1}),i.owl.error.addError("goodTab error",JSON.stringify(e.statusCode))})).catch((function(){o.setData({showModule:!1})}))},getGoodList:function(r,i,o,a){var n=this,d={shopidEncrypt:this.data.shopidEncrypt,shopid:o||this.data.shopId,cityid:a||this.data.cityId,extra:i||"推荐",filterbtnid:r||200122528,token:s.globalData.token||"",platform:202};return(0,e.request)({url:this.getDomain()+c,query:d}).then((function(e){if(e&&e.data&&200==e.data.code){var r=e.data.msg&&e.data.msg.productAreas&&e.data.msg.productAreas[0],i=r.itemArea&&r.itemArea.productItems||[];if(i.length){var o=i.map((function(e){var r=n.getTags(e);return t(t({},e),r)}));n.setData({goodsList:o,totalCount:r.more&&r.more.text,hasMore:r.more&&r.more.text,cardListUrl:r.more&&r.more.jumpUrl}),n.intersectionObserver()}}else n.setData({showModule:!1}),n.fire("goodList error",d,e)})).catch((function(t){n.fire("goodList error",d,t),n.setData({showModule:!1})}))},shopOptionsChange:function(t){var e=this;if(t){var i={shopid:t,shopidEncrypt:this.data.shopidEncrypt,token:s.globalData.token||"",platform:202};(0,r.getCityInfo)().then((function(t){var r={cityId:t.id,cityid:t.id};r&&r.cityId&&(i.cityid=r.cityId),e.setData({cityId:i.cityid,shopId:i.shopid}),e.getTabList(i)}))}},itemTap:function(t){n.moduleClick("b_dianping_nova_p23o27bd_mc",{poi_id:this.data.poi});var e=t.currentTarget.dataset.url;setTimeout((function(){e&&a.navigateTo({url:e})}),200)},toMore:function(){var t=this.data.cardListUrl;if(t){var e=t;if(-1===t.indexOf("index/pages/h5/h5")){var r=encodeURIComponent("".concat(t,"&product=mtwxapp"));e="/index/pages/h5/h5?f_token=1&weburl=".concat(r)}a.navigateTo({url:e})}},getDomain:function(){return"https://mapi.dianping.com"},intersectionObserver:function(){var t=this.data.observe;t||(t=this.createIntersectionObserver({thresholds:[0,.2,.3,.9,1],observeAll:!0}).relativeToViewport(),this.data.observer=t)},fire:function(t,e,r){i.owl.error.addError(t,r,!0),this.triggerEvent("error",{key:t,params:e,result:r})},getTags:function(t){var e={};return t&&t.pic&&t.pic.floatTags&&t.pic.floatTags.forEach((function(t){1===t.position?e._activePic=t.icon&&t.icon.picUrl:2===t.position||3===t.position||4===t.position||t.position})),e}}});
},{isPage:false,isComponent:true,currentFile:'dz-async/wedding-product-shelf/index.js'});require("dz-async/wedding-product-shelf/index.js");